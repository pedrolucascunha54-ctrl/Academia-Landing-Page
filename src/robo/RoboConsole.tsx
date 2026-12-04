import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, MapPin, MessageCircle, Send, Star } from "lucide-react";

// Simulação ilustrativa do robô trabalhando (empresas fictícias).
const EMPRESAS = [
  { nome: "Estúdio Bella Pele", nicho: "Estética", nota: "4,9", aval: 212 },
  { nome: "Oficina do Toninho", nicho: "Auto center", nota: "4,8", aval: 341 },
  { nome: "Pet Amigo Banho e Tosa", nicho: "Pet shop", nota: "4,7", aval: 188 },
];

const ETAPAS = [
  { icone: MapPin, texto: "Achou no Google Maps" },
  { icone: Send, texto: "Mandou mensagem no WhatsApp" },
  { icone: MessageCircle, texto: "Cliente respondeu" },
  { icone: Globe, texto: "Site montado e enviado" },
];

export default function RoboConsole() {
  const [i, setI] = useState(0);
  const [passo, setPasso] = useState(0);

  useEffect(() => {
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduz) {
      setPasso(ETAPAS.length);
      return;
    }
    const t = setInterval(() => {
      setPasso((p) => {
        if (p >= ETAPAS.length + 1) {
          setI((n) => (n + 1) % EMPRESAS.length);
          return 0;
        }
        return p + 1;
      });
    }, 1100);
    return () => clearInterval(t);
  }, []);

  const e = EMPRESAS[i];
  const vendeu = passo >= ETAPAS.length;

  return (
    <div className="relative mx-auto w-full max-w-[380px]">
      <div className="absolute left-1/2 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-neon/25 to-violet/25 blur-[100px]" />
      <div className="rounded-[2.4rem] border border-white/10 bg-[#141819] p-3 shadow-2xl">
        <div className="overflow-hidden rounded-[1.9rem] bg-[#0b0d0e]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <span className="font-mono-tech text-[11px] font-semibold text-neon">ROBÔ TRABALHANDO</span>
            <span className="flex items-center gap-1.5 text-[11px] text-muted">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#3fd17a]" />
              ao vivo
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="px-5 pb-6 pt-5"
            >
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-muted">{e.nicho}</p>
                <p className="mt-0.5 font-display text-2xl font-bold leading-tight text-paper">{e.nome}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="flex items-center gap-1 text-neon">
                    <Star className="h-3.5 w-3.5 fill-neon" /> {e.nota}
                  </span>
                  <span className="text-muted">{e.aval} avaliações</span>
                  <span className="rounded-full bg-violet/25 px-2 py-0.5 font-semibold text-[#f0a17e]">sem site</span>
                </div>
              </div>

              <ul className="mt-4 space-y-2.5">
                {ETAPAS.map((s, k) => {
                  const Icone = s.icone;
                  const on = passo > k;
                  return (
                    <li
                      key={s.texto}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-500 ${
                        on ? "bg-white/[0.06] text-paper" : "text-white/25"
                      }`}
                    >
                      <Icone className={`h-4 w-4 shrink-0 ${on ? "text-neon" : ""}`} />
                      {s.texto}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 h-12">
                <AnimatePresence>
                  {vendeu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 1.6, rotate: -8 }}
                      animate={{ opacity: 1, scale: 1, rotate: -4 }}
                      transition={{ type: "spring", stiffness: 300, damping: 16 }}
                      className="mx-auto w-fit rounded-lg border-2 border-[#3fd17a] px-4 py-1.5 font-display text-xl font-extrabold tracking-wide text-[#3fd17a]"
                    >
                      PRONTO PRA FECHAR
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">Simulação com empresas fictícias</p>
    </div>
  );
}
