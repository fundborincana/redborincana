import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";
import WhatsAppIcon from "@/components/WhatsAppIcon";

// Reemplaza a los formularios de información: la gente escribe por WhatsApp o llama.
// El mensaje inicial cambia según la página, para que el asistente sepa de qué tema viene.
const TEMAS = {
  general: {
    heading: "¿Quieres más información?",
    text: "Escríbenos por WhatsApp o llámanos, y alguien de nuestro equipo te orienta.",
    message: "Hola, quisiera más información sobre Red Borincana.",
  },
  cooperativa: {
    heading: "Conversemos sobre tu cooperativa",
    text: "Escríbenos por WhatsApp o llámanos para contarnos de tu cooperativa. No necesitas llegar con todo resuelto para empezar la conversación.",
    message: "Hola, soy de una cooperativa y quisiera información sobre Red Borincana.",
  },
  instalador: {
    heading: "Súmate a la red",
    text: "Escríbenos por WhatsApp o llámanos para empezar. Puede que te pidamos licencia, seguro y referencias más adelante.",
    message: "Hola, soy instalador y quisiera información para formar parte de la red de Red Borincana.",
  },
} as const;

export type TemaContacto = keyof typeof TEMAS;

export function whatsappLinkParaTema(tema: TemaContacto) {
  return whatsappLink(TEMAS[tema].message);
}

export default function ContactoDirecto({ tema = "general" }: { tema?: TemaContacto }) {
  const t = TEMAS[tema];
  const wa = whatsappLink(t.message);

  return (
    <section className="intake" id="contacto">
      <div className="wrap">
        <div className="intake-inner contacto-inner">
          <h2>{t.heading}</h2>
          <p>{t.text}</p>
          <div className="contacto-actions">
            {wa && (
              <a href={wa} className="cta-ghost contacto-link" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} />
                Escríbenos por WhatsApp
              </a>
            )}
            {PHONE_TEL && (
              <a href={`tel:${PHONE_TEL}`} className="cta-ghost contacto-link">
                <span>
                  Llámanos al <span className="contacto-numero">{PHONE_DISPLAY}</span>
                </span>
              </a>
            )}
          </div>
          <p className="contacto-correo">
            También puedes escribirnos a{" "}
            <a href="mailto:redborincana@fundacionborincana.org">redborincana@fundacionborincana.org</a>
          </p>
        </div>
      </div>
    </section>
  );
}
