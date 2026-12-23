import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/products";

export const metadata: Metadata = {
  title: "Política de Privacidade | WT Fibras",
  description:
    "Como a WT Fibras trata os dados de quem visita este site, conforme a LGPD.",
};

// Atualizar esta data sempre que o texto mudar
const UPDATED_AT = "23 de dezembro de 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl italic text-brand-deep">{title}</h2>
      <div className="mt-3 space-y-3 text-[0.95rem] leading-relaxed text-brand-deep/75">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-cream">
      <header className="border-b border-brand-deep/10">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
          <Link href="/" aria-label="Voltar para o início">
            <Image src="/images/logo.png" alt="WT Fibras" width={124} height={59} className="h-9 w-auto" />
          </Link>
          <Link href="/" className="text-sm font-semibold text-brand hover:underline">
            ← Voltar ao site
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-6 py-14">
        <p className="text-[0.7rem] font-semibold uppercase tracking-widest2 text-brand">
          LGPD · Lei nº 13.709/2018
        </p>
        <h1 className="mt-3 font-display text-4xl italic leading-tight text-brand-deep sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-3 text-sm text-brand-deep/50">Última atualização: {UPDATED_AT}</p>

        <Section title="Quem somos">
          <p>
            Este site é mantido pela WTFIBRAS LTDA, CNPJ 40.389.752/0001-00, com
            endereço na Av. Prof. Luiz Ignácio Anhaia Mello, 1773, Vila Prudente,
            São Paulo/SP. A WT Fibras é a controladora dos dados tratados aqui.
          </p>
        </Section>

        <Section title="Quais dados coletamos">
          <p>
            Este site não tem formulários e não pede seu nome, e-mail ou
            telefone. Quando você navega, coletamos automaticamente dados técnicos
            de uso:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>páginas visitadas, cliques nos botões e origem do acesso (por exemplo, um anúncio);</li>
            <li>endereço IP, tipo de navegador e de aparelho;</li>
            <li>identificadores gravados em cookies do seu navegador.</li>
          </ul>
          <p>
            Se você clicar em um botão de WhatsApp, a conversa acontece no próprio
            WhatsApp, e os dados que você enviar lá (como nome e telefone) passam a
            ser tratados para responder seu atendimento e orçamento.
          </p>
        </Section>

        <Section title="Para que usamos">
          <ul className="list-disc space-y-1 pl-5">
            <li>medir as visitas e entender quais produtos despertam mais interesse;</li>
            <li>medir o resultado dos nossos anúncios e mostrá-los a pessoas com mais chance de se interessar;</li>
            <li>responder seus contatos e enviar orçamentos pelo WhatsApp.</li>
          </ul>
          <p>
            O tratamento se baseia no legítimo interesse da WT Fibras em divulgar e
            melhorar seus produtos e, no atendimento, nas tratativas que antecedem
            uma compra que você solicitou.
          </p>
        </Section>

        <Section title="Com quem compartilhamos">
          <p>Usamos ferramentas de terceiros que recebem esses dados de navegação:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Meta</strong> (Facebook e Instagram), pelo Meta Pixel e pela API
              de Conversões, para medir e direcionar anúncios;
            </li>
            <li>
              <strong>Google</strong>, pelo Google Analytics, para estatísticas de visita;
            </li>
            <li>
              <strong>Vercel</strong>, empresa que hospeda o site.
            </li>
          </ul>
          <p>
            Essas empresas podem processar os dados fora do Brasil, conforme suas
            próprias políticas de privacidade. Não vendemos seus dados.
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            Cookies são pequenos arquivos gravados no seu navegador. Você pode
            apagá-los ou bloqueá-los nas configurações do navegador a qualquer
            momento; o site continua funcionando normalmente. Também é possível
            ajustar os anúncios que você vê nas configurações de anúncios da sua
            conta Meta ou Google.
          </p>
        </Section>

        <Section title="Por quanto tempo guardamos">
          <p>
            Os dados de navegação ficam guardados pelo tempo definido por cada
            ferramenta para gerar relatórios. As conversas de atendimento são
            mantidas enquanto forem necessárias para o atendimento, a venda e as
            obrigações legais.
          </p>
        </Section>

        <Section title="Seus direitos">
          <p>
            Pela LGPD, você pode pedir a qualquer momento: confirmação de que
            tratamos seus dados, acesso, correção, anonimização ou eliminação,
            informações sobre compartilhamento e a revogação do consentimento, quando
            for o caso. Você também pode reclamar à Autoridade Nacional de Proteção
            de Dados (ANPD).
          </p>
        </Section>

        <Section title="Como falar com a gente">
          <p>
            Para qualquer pedido sobre seus dados, fale com a WT Fibras pelo
            WhatsApp{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand hover:underline"
            >
              (11) 96142-5394
            </a>{" "}
            ou no endereço acima.
          </p>
          <p>
            Esta política pode ser atualizada; a data no topo indica a versão
            vigente.
          </p>
        </Section>
      </article>
    </main>
  );
}
