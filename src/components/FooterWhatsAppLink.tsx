"use client";

import { WHATSAPP_URL } from "@/lib/products";
import { trackWhatsappContact } from "@/lib/meta";

export function FooterWhatsAppLink() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsappContact()}
      className="whitespace-nowrap font-semibold text-cream underline-offset-4 hover:underline"
    >
      (11) 96142-5394
    </a>
  );
}