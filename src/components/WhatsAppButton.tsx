import { whatsappHref } from "@/lib/contact";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function WhatsAppButton() {
  if (!whatsappHref) return null;

  return (
    <a
      href={whatsappHref}
      className="whatsapp-fab"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      title="Escríbenos por WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
