"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type PayPalButtons = { render: (el: HTMLElement) => Promise<void>; close: () => void };

declare global {
  interface Window {
    paypal?: { Buttons: (options: unknown) => PayPalButtons };
  }
}

const SDK_ID = "paypal-sdk";

// Límite de PayPal para custom_id.
const MAX_COMPANIA = 127;

function loadSdk(clientId: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.paypal) return resolve();
    let script = document.getElementById(SDK_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = SDK_ID;
      script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&vault=true&intent=subscription`;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener("load", () => resolve());
    script.addEventListener("error", () => reject(new Error("No se pudo cargar PayPal")));
  });
}

export default function PayPalSubscribeButton({
  clientId,
  planId,
  successHref,
}: {
  clientId: string;
  planId: string;
  successHref: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [failed, setFailed] = useState(false);
  const [missingCompany, setMissingCompany] = useState(false);
  // El nombre de la compañía va en custom_id, para saber de qué instalador es cada pago. Se guarda
  // en una referencia porque los botones de PayPal se dibujan una sola vez.
  const company = useRef("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let buttons: PayPalButtons | undefined;
    let cancelled = false;

    loadSdk(clientId)
      .then(() => {
        if (cancelled || !container.current || !window.paypal) return;
        buttons = window.paypal.Buttons({
          style: { shape: "rect", color: "gold", layout: "vertical", label: "subscribe" },
          onClick: (_data: unknown, actions: { resolve: () => unknown; reject: () => unknown }) => {
            if (company.current.trim()) return actions.resolve();
            setMissingCompany(true);
            input.current?.focus();
            return actions.reject();
          },
          createSubscription: (
            _data: unknown,
            actions: { subscription: { create: (o: { plan_id: string; custom_id: string }) => Promise<string> } }
          ) =>
            actions.subscription.create({
              plan_id: planId,
              custom_id: company.current.trim().slice(0, MAX_COMPANIA),
            }),
          onApprove: () => {
            router.push(successHref);
          },
        });
        return buttons.render(container.current);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      buttons?.close();
    };
  }, [clientId, planId, successHref, router]);

  if (failed) {
    return (
      <p className="membresia-note">
        No pudimos cargar el botón de pago. Recarga la página o escríbenos a redborincana@fundacionborincana.org.
      </p>
    );
  }

  return (
    <>
      <div className="paypal-compania">
        <label htmlFor="compania">Nombre de la compañía</label>
        <input
          ref={input}
          id="compania"
          type="text"
          required
          maxLength={MAX_COMPANIA}
          autoComplete="organization"
          aria-invalid={missingCompany}
          aria-describedby={missingCompany ? "compania-error" : undefined}
          onChange={(e) => {
            company.current = e.target.value;
            if (e.target.value.trim()) setMissingCompany(false);
          }}
        />
        {missingCompany && (
          <p id="compania-error" className="paypal-compania-error" role="alert">
            Escribe el nombre de tu compañía para continuar con PayPal.
          </p>
        )}
      </div>
      <div ref={container} />
    </>
  );
}
