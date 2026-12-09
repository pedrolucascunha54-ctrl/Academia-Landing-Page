import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Globe,
  GraduationCap,
  Handshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Target,
  Users,
  Wrench,
  XCircle,
  Sparkles,
} from "lucide-react";
import Container from "../components/ui/Container";
import Reveal from "../components/ui/Reveal";
import RoboConsole from "./RoboConsole";
import VslPlayer from "./VslPlayer";
import ScrollCarousel from "../components/ui/ScrollCarousel";
import ImageCard from "../components/ui/ImageCard";
import { INSTAGRAM_URL, PLANOS } from "../lib/config";

const IR_PLANOS = "#planos";
const A_PARTIR = "Planos a partir de R$ 97 por mês";

function Cta({ children = "QUERO O ROBÔ", className = "" }: { children?: string; className?: string }) {
  return (
    <a
      href={IR_PLANOS}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon to-violet px-7 py-4 text-sm font-bold text-[#0f1214] shadow-[0_0_35px_rgba(232,163,61,0.4)] transition-transform hover:scale-105 sm:text-base ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Titulo({ kicker, children }: { kicker: string; children: ReactNode }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="font-mono-tech text-xs font-semibold text-neon sm:text-sm">{kicker}</p>
      <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] text-paper sm:text-5xl">{children}</h2>
    </Reveal>
  );
}

const PASSOS = [
  { icone: MapPin, t: "Caça", d: "Acha na Biblioteca de Anúncios da Meta quem paga anúncio e não tem site, e no Google Maps empresas com nota boa e sem site. Confere o domínio antes pra não chamar quem já tem." },
  { icone: MessageCircle, t: "Conversa", d: "Chama no WhatsApp sozinho, com mensagens curtas que parecem de gente, e responde as dúvidas do roteiro." },
  { icone: Globe, t: "Constrói", d: "Quando a pessoa se interessa, o Construtor de Sites monta o site da empresa com IA, com nome, fotos e serviços dela." },
  { icone: Handshake, t: "Você fecha", d: "O cliente recebe a prévia do site dele pronto. Você só entra na conversa com quem já quer comprar." },
];

const PLACAR = [
  { n: "184", l: "empresas abordadas" },
  { n: "114", l: "responderam" },
  { n: "8", l: "pediram a prévia" },
  { n: "3", l: "sites vendidos" },
];

const RECEBE = [
  { icone: Bot, t: "Robô SDR", d: "O robô que acha as empresas e conversa no WhatsApp por você, com limite diário e envio espaçado." },
  { icone: Wrench, t: "Construtor de Sites", d: "O agente que monta o site do cliente com IA pra você mandar a prévia antes de qualquer reunião." },
  { icone: Sparkles, t: "Curso completo de criação de sites", d: "Tudo que tinha no curso de sites: criar com IA, colocar animações, editar o site do jeito que o cliente pedir e publicar no ar com domínio." },
  { icone: GraduationCap, t: "Curso de uso", d: "Aulas mostrando como ligar, escolher o nicho, ajustar as mensagens e fechar a venda do site." },
  { icone: Target, t: "Treine o seu robô", d: "Escolha o nicho e a cidade, conte a sua ideia e o robô monta as mensagens. Já vem com modelos prontos por nicho (estética, dentista, restaurante, advogado e outros) pra você editar do seu jeito." },
  { icone: ShieldCheck, t: "Atualizações todo mês", d: "O robô e o curso recebem melhorias e aulas novas enquanto você for assinante." },
  { icone: Users, t: "Grupo de suporte", d: "Acesso ao grupo com os alunos e comigo pra tirar dúvida, mostrar a conversa e pedir ajuda pra fechar." },
];

// Prints reais do grupo de suporte (os mesmos do site do curso).
const PRINTS = [
  { src: "/images/suporte-01.webp", alt: "Aluno agradecendo após fechar uma venda e receber o pagamento" },
  { src: "/images/suporte-02.webp", alt: "Tirando dúvida de aluno no grupo sobre como abordar clientes" },
  { src: "/images/suporte-03.webp", alt: "Ajudando aluno no grupo com o follow-up da prospecção" },
  { src: "/images/suporte-04.webp", alt: "Aluno fechando venda de site por R$1.000" },
  { src: "/images/suporte-05.webp", alt: "Aluno entregando sua primeira landing page" },
  { src: "/images/suporte-06.webp", alt: "Alunos comentando a qualidade do primeiro site entregue" },
  { src: "/images/suporte-07.webp", alt: "Aluno contando que fechou dois contratos de R$1.200" },
  { src: "/images/suporte-08.webp", alt: "Aluno comemorando no grupo um contrato de R$4.500 com uma clínica de estética" },
  { src: "/images/suporte-09.webp", alt: "Aluno fechando site mais Google Meu Negócio por R$1.297" },
  { src: "/images/suporte-10.webp", alt: "Comprovante de Pix de R$1.000 recebido por um aluno" },
  { src: "/images/suporte-11.webp", alt: "Comprovante de Pix de R$800 recebido por um aluno" },
];

const CURSO_SITES = [
  "Criar o site do zero com IA, mesmo sem saber programar",
  "Colocar animações que impressionam o cliente",
  "Editar textos, fotos, cores e seções do site",
  "Fazer as alterações que o cliente pedir depois da entrega",
  "Subir o site no ar com hospedagem grátis",
  "Ligar o domínio do cliente (.com.br ou .com)",
  "Deixar o site pronto pro Google",
  "Apresentar a prévia e fechar a venda",
  "Biblioteca de prompts e modelos de sites",
  "Scripts de prospecção, proposta, contrato e checklist de entrega",
];

const BONUS = [
  { icone: ShoppingBag, t: "Curso de E-commerce", d: "Como montar loja online pra vender também pra quem precisa de mais que um site." },
  { icone: Target, t: "Curso de Gestão de Tráfego", d: "Anúncios no Meta pra você oferecer tráfego junto com o site." },
];

const PRA_QUEM = [
  "Quem já faz site e trava na hora de achar cliente",
  "Quem quer começar a vender site e não sabe por onde prospectar",
  "Agência pequena que quer prospectar sem contratar SDR",
  "Quem cansou de mandar mensagem na mão o dia inteiro",
];
const NAO_E = [
  "Quem procura dinheiro fácil sem conversar com cliente",
  "Quem quer disparar milhares de mensagens por dia",
];

const FAQ = [
  { q: "Preciso saber programar?", a: "Não. Você recebe o robô pronto, as aulas de uso, o curso completo de sites (criar com IA, editar e subir com domínio) e a minha ajuda na instalação." },
  {
    q: "O que eu preciso ter?",
    a: "Um número de WhatsApp só pro robô (o ideal é um chip separado com WhatsApp Business). Nos dois planos você usa pelo painel online. No plano Robô SDR com a sua chave do Claude, também precisa de uma chave de API da Anthropic com créditos. Não precisa instalar nada.",
  },
  {
    q: "Preciso pagar a assinatura do Claude?",
    a: "No plano Completo, não: a IA já vem inclusa nos R$ 197. No plano Robô SDR com a sua chave do Claude, você paga a IA direto pra Anthropic, só o que usar, pela sua chave de API, e por isso o plano custa R$ 97. Em média, as conversas do robô gastam de R$ 5 a 15 por mês e cada prévia de site no máximo R$ 3. Importante: a assinatura do Claude Pro ou Max não serve aqui, porque é outra conta. Você precisa de créditos de API no console da Anthropic (a partir de US$ 5).",
  },
  {
    q: "Quantas prévias de site eu posso fazer?",
    a: "No plano Completo são 10 prévias por mês (2 liberadas nos primeiros 7 dias e as outras 8 depois), e se precisar de mais você compra um pacote extra de 10 por R$ 47. No plano Robô SDR com a sua chave do Claude, não tem limite do robô: cada prévia gasta da sua conta na Anthropic. E com o curso de sites você também aprende a montar sites com IA por conta própria.",
  },
  {
    q: "Quantas empresas o robô chama por dia?",
    a: "O recomendado é de 25 a 50 por dia em cada número de WhatsApp, com intervalo entre as mensagens, pra proteger o seu número. Vale pros dois planos.",
  },
  {
    q: "Consigo escolher o nicho e mudar as mensagens?",
    a: "Sim. Antes de ligar, você treina o seu robô: escolhe o nicho e a cidade, conta a sua ideia e ele monta as mensagens. Já vem com modelos prontos por nicho pra você editar como quiser.",
  },
  {
    q: "Posso cancelar?",
    a: "Pode, quando quiser, direto na Cakto. Ao cancelar, o acesso ao painel, ao robô e às aulas termina no fim do mês já pago. Os sites que você já vendeu continuam seus.",
  },
  {
    q: "Tem outros agentes além do robô?",
    a: "Sim. No checkout você pode adicionar o Agente Editor de Vídeos e o Agente Gestor de Tráfego, cada um com valor à parte.",
  },
  {
    q: "O robô garante que eu vou vender?",
    a: "Não. Ele faz a parte pesada: achar as empresas, puxar conversa e montar a prévia do site. Fechar a venda depende de você. Os números desta página são do meu próprio robô.",
  },
  {
    q: "Meu WhatsApp pode ser bloqueado?",
    a: "O robô manda poucas mensagens por dia e com intervalo entre elas, justamente pra reduzir esse risco. Mesmo assim, use um número separado do seu pessoal.",
  },
  {
    q: "Vou ter suporte depois de comprar?",
    a: "Sim. Você entra no grupo de suporte com os alunos e comigo, além da minha ajuda pra deixar o robô rodando.",
  },
  { q: "Os cursos de E-commerce e Tráfego são cobrados à parte?", a: "Não. Eles vêm de bônus nos dois planos." },
  { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia. Pediu dentro do prazo, recebe o valor de volta." },
];

function Pergunta({ q, a }: { q: string; a: string }) {
  const [aberta, setAberta] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setAberta((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-paper sm:text-lg"
        aria-expanded={aberta}
      >
        {q}
        <ChevronDown className={`h-5 w-5 shrink-0 text-neon transition-transform ${aberta ? "rotate-180" : ""}`} />
      </button>
      {aberta && <p className="pb-5 text-muted">{a}</p>}
    </div>
  );
}

function Video({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <div className="glass glow-border relative mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-3xl">
      <video
        src={src}
        poster={poster}
        controls
        playsInline
        preload="none"
        aria-label={label}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export default function RoboPage() {
  return (
    <div className="pb-24 sm:pb-0">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1214]/85 backdrop-blur">
        <Container className="flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-2 font-display text-xl font-bold text-paper">
            <Bot className="h-6 w-6 text-neon" /> Robô Vendedor de Sites
          </a>
          <a
            href={IR_PLANOS}
            className="hidden rounded-full bg-neon px-5 py-2.5 text-sm font-bold text-[#0f1214] sm:inline-flex"
          >
            Quero o robô
          </a>
        </Container>
      </header>

      <main>
        {/* HERO */}
        <section id="inicio" className="relative overflow-hidden pb-20 pt-14 sm:pt-20">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(184,85,46,0.2),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(232,163,61,0.18),transparent_42%)]" />
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />
          </div>
          <Container>
            <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-y-6">
              <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 font-mono-tech text-xs font-semibold text-neon"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-neon" /> Robô SDR + Construtor + Curso completo de sites
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mt-6 font-display text-5xl font-bold leading-[1.02] text-paper sm:text-6xl lg:text-[4.2rem]"
                >
                  Prospectar cliente todo dia é a parte mais chata de vender site.{" "}
                  <span className="text-gradient">Agora um robô faz isso por você.</span>
                </motion.h1>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
              >
                <VslPlayer src="/videos/robo-vsl.mp4" poster="/images/robo-vsl-poster.jpg" />
              </motion.div>
              <div className="text-center lg:col-start-1 lg:row-start-2 lg:self-start lg:text-left">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mx-auto max-w-xl text-lg leading-relaxed text-muted lg:mx-0"
                >
                  Ele procura quem anuncia no Instagram e não tem site (direto na Biblioteca de Anúncios da Meta) e
                  empresas sem site no Google Maps, chama no WhatsApp sozinho e, quando a pessoa responde, monta o site
                  dela com IA. Você só entra pra fechar.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
                >
                  <Cta />
                  <a href="#video" className="text-sm font-semibold text-paper underline decoration-neon/60 underline-offset-4">
                    Ver o robô funcionando
                  </a>
                </motion.div>
                <p className="mt-6 text-sm text-muted">
                  <span className="font-semibold text-paper">{A_PARTIR}</span>. Cancele quando quiser.
                </p>
              </div>
            </div>
            <motion.figure
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mx-auto mt-16 max-w-6xl"
            >
              <div className="glass glow-border overflow-hidden rounded-3xl">
                <img
                  src="/images/escritorio-agentes.jpg"
                  alt="Meu escritório de agentes de IA, com o Chefe, o Assistente, o Editor de Vídeo, o Gestor de Anúncios e o Secretário trabalhando"
                  width={1600}
                  height={940}
                  className="block h-auto w-full"
                />
              </div>
              <figcaption className="mt-4 text-center text-sm text-muted">
                <span className="font-semibold text-paper">Meu escritório de agentes de IA.</span> Cada mesa é um agente
                trabalhando com o Claude. O robô vendedor é um deles.
              </figcaption>
            </motion.figure>
          </Container>
        </section>

        {/* PROBLEMA */}
        <section className="border-y border-white/10 bg-[#0b0d0e] py-20">
          <Container>
            <Titulo kicker="A dor de todo dia">Procurar, copiar, colar, mandar, esperar. E ser ignorado.</Titulo>
            <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
              {[
                "Horas no Google Maps e no Instagram caçando empresa sem site, uma por uma.",
                "Copiar e colar a mesma mensagem 50 vezes por dia e quase ninguém responder.",
                "Quem responde pede um exemplo, você demora pra montar e a conversa esfria.",
                "Enquanto prospecta, não sobra tempo pra fazer os sites que já vendeu.",
              ].map((t, k) => (
                <Reveal key={t} delay={k * 0.08} className="glass rounded-2xl p-6">
                  <XCircle className="h-6 w-6 text-violet" />
                  <p className="mt-4 text-paper">{t}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mx-auto mt-10 max-w-2xl text-center">
              <p className="text-xl font-semibold text-paper">
                O robô faz essa parte todo dia, sozinho. Você só entra quando o cliente já quer o site.
              </p>
            </Reveal>
          </Container>
        </section>

        {/* COMO FUNCIONA */}
        <section id="como-funciona" className="py-24">
          <Container>
            <Titulo kicker="Como funciona">Dois agentes trabalhando juntos, do primeiro “oi” ao site pronto.</Titulo>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PASSOS.map((p, k) => {
                const Icone = p.icone;
                return (
                  <Reveal key={p.t} delay={k * 0.08} className="glass relative rounded-2xl p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neon/15">
                      <Icone className="h-6 w-6 text-neon" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-bold text-paper">{p.t}</h3>
                    <p className="mt-2 text-muted">{p.d}</p>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={0.1} className="mx-auto mt-14 max-w-xl">
              <RoboConsole />
            </Reveal>
          </Container>
        </section>

        {/* VIDEO */}
        <section id="video" className="bg-[#0b0d0e] py-24">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal>
                <p className="font-mono-tech text-sm font-semibold text-neon">Veja de verdade</p>
                <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] text-paper sm:text-5xl">
                  Esse é o meu robô rodando no meu WhatsApp.
                </h2>
                <p className="mt-5 max-w-lg text-lg text-muted">
                  Gravei a tela enquanto ele achava as empresas, mandava as mensagens e respondia quem chamou de volta. É
                  exatamente isso que você vai ter instalado.
                </p>
                <div className="mt-8">
                  <Cta />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <Video
                  src="/videos/robo-apresentacao.mp4"
                  poster="/images/robo-apresentacao-poster.jpg"
                  label="Robô SDR trabalhando no WhatsApp"
                />
              </Reveal>
            </div>
          </Container>
        </section>

        {/* PLACAR */}
        <section className="py-24">
          <Container>
            <Titulo kicker="Placar real do meu robô">17 dias rodando sozinho.</Titulo>
            <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
              {PLACAR.map((p, k) => (
                <Reveal key={p.l} delay={k * 0.08} className="glass rounded-2xl p-6 text-center">
                  <p className="font-display text-6xl font-extrabold leading-none text-neon">{p.n}</p>
                  <p className="mt-2 text-sm text-paper">{p.l}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-12">
              <Video src="/videos/robo-placar.mp4" poster="/images/robo-placar-poster.jpg" label="Placar de 17 dias do robô" />
            </div>
            <p className="mx-auto mt-6 max-w-xl text-center text-sm text-muted">
              Resultado do meu robô, no meu número. O seu depende do nicho, da cidade e de como você conduz a conversa.
            </p>
          </Container>
        </section>

        {/* GRUPO DE SUPORTE */}
        <section id="suporte" className="border-y border-white/10 bg-[#0b0d0e] pb-10 pt-24">
          <Container>
            <Titulo kicker="Grupo de suporte">Você não fica sozinho depois de comprar.</Titulo>
            <Reveal className="mx-auto mt-5 max-w-2xl text-center">
              <p className="text-lg text-muted">
                Prints reais do grupo: alunos tirando dúvida, fechando venda de site e recebendo ajuda direto comigo.
              </p>
            </Reveal>
          </Container>
          <ScrollCarousel items={PRINTS} renderItem={(item) => <ImageCard src={item.src} alt={item.alt} />} />
        </section>

        {/* O QUE RECEBE */}
        <section className="border-y border-white/10 bg-[#0b0d0e] py-24">
          <Container>
            <Titulo kicker="O que você recebe">O robô, os agentes e o curso completo de sites.</Titulo>
            <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2">
              {RECEBE.map((r, k) => {
                const Icone = r.icone;
                return (
                  <Reveal key={r.t} delay={k * 0.06} className="glass flex gap-5 rounded-2xl p-6">
                    <Icone className="h-8 w-8 shrink-0 text-neon" />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-paper">{r.t}</h3>
                      <p className="mt-1 text-muted">{r.d}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="mx-auto mt-10 max-w-5xl">
              <div className="glass rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-7 w-7 shrink-0 text-neon" />
                  <h3 className="font-display text-2xl font-bold text-paper">Não é só o robô: no curso de sites você aprende</h3>
                </div>
                <p className="mt-2 text-muted">
                  O mesmo conteúdo do curso de criação de sites, do zero até o site no ar com o domínio do cliente.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {CURSO_SITES.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-paper/90">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neon" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal className="mx-auto mt-10 max-w-5xl">
              <div className="flex gap-4 rounded-2xl border border-neon/40 bg-neon/10 p-6">
                <Bot className="h-7 w-7 shrink-0 text-neon" />
                <div>
                  <h3 className="font-display text-xl font-bold text-paper">Tem ou não tem Claude? Tem plano pros dois</h3>
                  <p className="mt-1 text-muted">
                    O robô funciona com o Claude, a IA da Anthropic. No plano Completo a IA já vem inclusa e você usa
                    pelo painel online, sem conta no Claude. Se preferir pagar a IA direto pra Anthropic (só o Claude funciona, não ChatGPT), o
                    plano Robô SDR com a sua chave do Claude sai por R$ 97: você cola a sua chave de API no painel.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal className="mx-auto mt-14 max-w-5xl">
              <p className="text-center font-mono-tech text-sm font-semibold text-neon">E de bônus</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {BONUS.map((b) => {
                  const Icone = b.icone;
                  return (
                    <div key={b.t} className="flex gap-5 rounded-2xl border border-dashed border-neon/40 p-6">
                      <Icone className="h-8 w-8 shrink-0 text-violet" />
                      <div>
                        <h3 className="font-display text-2xl font-bold text-paper">{b.t}</h3>
                        <p className="mt-1 text-muted">{b.d}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </Container>
        </section>

        {/* PARA QUEM */}
        <section className="py-24">
          <Container>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1.4fr_1fr]">
              <Reveal className="glass rounded-2xl p-8">
                <h2 className="font-display text-3xl font-bold text-paper">É pra você se</h2>
                <ul className="mt-6 space-y-4">
                  {PRA_QUEM.map((t) => (
                    <li key={t} className="flex gap-3 text-paper">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neon" /> {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="rounded-2xl border border-white/10 p-8">
                <h2 className="font-display text-3xl font-bold text-paper">Não é pra</h2>
                <ul className="mt-6 space-y-4">
                  {NAO_E.map((t) => (
                    <li key={t} className="flex gap-3 text-muted">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-violet" /> {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* PLANOS */}
        <section id="planos" className="relative overflow-hidden bg-[#0b0d0e] py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(232,163,61,0.16),transparent_55%)]" />
          <Container className="relative">
            <Titulo kicker="Planos">Escolha o seu plano</Titulo>
            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
              {PLANOS.map((p, k) => (
                <Reveal
                  key={p.id}
                  delay={k * 0.08}
                  className={`relative flex flex-col rounded-3xl p-8 sm:p-10 ${p.destaque ? "glass glow-border" : "border border-white/15"}`}
                >
                  {p.destaque && (
                    <span className="absolute -top-3 left-8 rounded-full bg-neon px-3 py-1 text-xs font-bold text-[#0f1214]">
                      Mais fácil de usar
                    </span>
                  )}
                  <p className="font-mono-tech text-sm font-semibold text-neon">Plano {p.nome}</p>
                  <p className="mt-4 font-display text-5xl font-extrabold leading-none text-paper sm:text-6xl">
                    {p.preco}
                    <span className="text-xl font-semibold text-muted"> por mês</span>
                  </p>
                  <p className="mt-4 text-muted">{p.resumo}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 text-left">
                    {p.itens.map((t) => (
                      <li key={t} className="flex gap-3 text-paper">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-neon" /> {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.checkout}
                    className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-bold sm:text-base ${p.destaque ? "bg-gradient-to-r from-neon to-violet text-[#0f1214]" : "border border-neon/60 text-paper"}`}
                  >
                    Assinar por {p.preco}/mês <ArrowRight className="h-4 w-4" />
                  </a>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted">
              <ShieldCheck className="h-4 w-4 shrink-0 text-neon" /> 7 dias de garantia. Cancele quando quiser. Pagamento seguro pela Cakto.
            </p>
            <p className="mt-3 text-center text-sm text-muted">
              Bônus nos dois planos: {BONUS.map((b) => b.t).join(" e ")}.
            </p>
          </Container>
        </section>

        {/* FAQ */}
        <section className="py-24">
          <Container>
            <Titulo kicker="Dúvidas">Perguntas frequentes</Titulo>
            <div className="mx-auto mt-10 max-w-3xl">
              {FAQ.map((f) => (
                <Pergunta key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </Container>
        </section>

        {/* CTA FINAL */}
        <section className="border-t border-white/10 py-20">
          <Container className="text-center">
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.05] text-paper sm:text-5xl">
              Enquanto você dorme, ele já está achando o próximo cliente.
            </h2>
            <Cta className="mt-9" />
          </Container>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-muted">
        <Container>
          <p>Robô Vendedor de Sites · <a href={INSTAGRAM_URL} className="underline">Instagram</a></p>
          <p className="mt-2">Resultados variam. Não há garantia de vendas.</p>
        </Container>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0f1214]/95 p-3 backdrop-blur sm:hidden">
        <a
          href={IR_PLANOS}
          className="flex items-center justify-between rounded-full bg-gradient-to-r from-neon to-violet px-5 py-3 text-[#0f1214]"
        >
          <span className="text-sm font-extrabold">A partir de R$ 97/mês</span>
          <span className="flex items-center gap-1 text-sm font-bold">
            VER PLANOS <ArrowRight className="h-4 w-4" />
          </span>
        </a>
      </div>
    </div>
  );
}
