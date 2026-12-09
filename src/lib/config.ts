// Configurações editáveis da oferta.
// Troque CHECKOUT_URL pelo link do checkout assim que estiver pronto.
// Produto "Robô Vendedor de Sites" (R$ 197, era 297) na Cakto. 12x = valor do checkout com a taxa de serviço.
const CHECKOUT_BASE = "https://pay.cakto.com.br/kxmvbvm_1412747";

// Repassa as UTMs (e o fbclid) da visita para o checkout, senão a Cakto
// registra a venda sem origem.
function comOrigem(base: string) {
  try {
    const visita = new URLSearchParams(window.location.search);
    const repassar = new URLSearchParams();
    visita.forEach((v, k) => {
      if (/^(utm_|sck$|src$|fbclid$)/.test(k)) repassar.set(k, v);
    });
    const q = repassar.toString();
    return q ? `${base}?${q}` : base;
  } catch {
    return base;
  }
}

export const CHECKOUT_URL = comOrigem(CHECKOUT_BASE);

export const INSTAGRAM_URL = "https://www.instagram.com/jovem_visiionarioo/";

export const PRICE_PROMO = "R$ 197,00";
export const PRICE_INSTALLMENTS = "12x de R$ 21,99";
export const PRICE_ORIGINAL = "R$ 697,00"; // só usado pelos componentes antigos do curso

// ASSINATURA (prévia, 09/12): 2 planos mensais. Os checkouts de assinatura ainda não
// existem na Cakto: até lá os botões levam pra seção #planos.
export type Plano = {
  id: "completo" | "sua-ia";
  nome: string;
  preco: string; // valor por mês
  resumo: string;
  itens: string[];
  checkout: string;
  destaque?: boolean;
};

export const PLANOS: Plano[] = [
  {
    id: "completo",
    nome: "Completo",
    preco: "R$ 197",
    resumo: "Entra no painel online, conecta o WhatsApp e usa. A IA já vem inclusa.",
    itens: [
      "Painel online: funciona de qualquer computador ou celular",
      "IA inclusa: não precisa ter conta no Claude",
      "10 prévias de site por mês (2 nos primeiros 7 dias; pacote extra de 10 por R$\u00a047)",
      "Robô SDR: acha as empresas e conversa no WhatsApp",
      "Curso completo de criação de sites com IA (completo a partir do 8º dia), com aulas novas todo mês",
      "Grupo de suporte comigo",
    ],
    checkout: "#planos",
    destaque: true,
  },
  {
    id: "sua-ia",
    nome: "Robô SDR com a sua chave do Claude",
    preco: "R$ 97",
    resumo: "Funciona só com o Claude, pela chave de API da Anthropic. ChatGPT e outras IAs não funcionam, e a assinatura Claude Pro ou Max também não serve aqui.",
    itens: [
      "Painel online: funciona de qualquer computador ou celular",
      "Robô SDR: acha as empresas e conversa no WhatsApp",
      "Prévias de site sem limite do robô",
      "IA à parte, paga direto pra Anthropic: em média R$\u00a05 a 15 por mês nas conversas + até R$\u00a03 por prévia",
      "Curso completo de criação de sites com IA (completo a partir do 8º dia), com aulas novas todo mês",
      "Grupo de suporte comigo",
    ],
    checkout: "#planos",
  },
];
