import Image from "next/image";
import Link from "next/link";
import { FooterWhatsAppLink } from "./FooterWhatsAppLink";

const INSTAGRAM_URL = "https://www.instagram.com/wtfibras_/";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-deep text-cream/70">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 py-14 text-center">
        <div className="flex flex-col items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="WT Fibras"
            width={124}
            height={59}
            className="h-9 w-auto brightness-0 invert opacity-90"
          />
          <p className="text-sm">
            Av. Prof. Luiz Ignácio Anhaia Mello, 1773 — Vila Prudente, São
            Paulo/SP
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram da WT Fibras"
            className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream transition-colors duration-300 hover:bg-cream/20"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
        </div>

        <p className="max-w-xl text-sm leading-relaxed">
          Para informações sobre prazos, custos e condições de entrega, fale
          com nossos consultores pelo número{" "}
          <FooterWhatsAppLink />
          .
        </p>

        <div className="flex flex-col items-center gap-3">
          <p className="text-[0.65rem] uppercase tracking-widest2 text-cream/40">
            Formas de pagamento
          </p>
          <div className="rounded-2xl bg-cream px-4 py-3">
            <Image
              src="/images/formas-pagamento.png"
              alt="Visa, Mastercard, Elo, Hipercard, American Express e Boleto"
              width={759}
              height={91}
              className="h-auto w-[300px] sm:w-[420px]"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <p className="mx-auto max-w-4xl px-6 py-6 text-center text-xs leading-relaxed text-cream/40">
          © {new Date().getFullYear()} WTFIBRAS LTDA · CNPJ 40.389.752/0001-00
          · Todos os direitos reservados · Feito por Stockmann Company
          {" · "}
          <Link
            href="/politica-de-privacidade"
            className="underline-offset-4 transition-colors hover:text-cream/70 hover:underline"
          >
            Política de Privacidade
          </Link>
        </p>
      </div>
    </footer>
  );
}
