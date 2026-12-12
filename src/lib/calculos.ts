// Todas as regras financeiras do Fluxa ficam aqui. Nunca calcular nas telas.

export function formatarReais(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarPercentual(valor: number, casas = 1): string {
  return (valor * 100).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas }) + "%";
}

export type Resultado = {
  vendas: number;
  deducoes: number; // taxas de maquininha e apps, impostos
  custosVariaveis: number; // "Custos que crescem com as vendas"
  custosFixos: number; // "Custos que você paga todo mês"
};

/** Lucro (ou prejuízo, se negativo) = vendas − deduções − variáveis − fixos. */
export function lucro(r: Resultado): number {
  return r.vendas - r.deducoes - r.custosVariaveis - r.custosFixos;
}

/** Margem = resultado ÷ receitas do resultado. */
export function margem(r: Resultado): number {
  return r.vendas > 0 ? lucro(r) / r.vendas : 0;
}

/** Ponto de equilíbrio = custos fixos ÷ (1 − custos variáveis ÷ vendas). Deduções contam como variáveis. */
export function pontoEquilibrio(r: Resultado): number {
  if (r.vendas <= 0) return 0;
  const variaveis = r.deducoes + r.custosVariaveis;
  const contribuicao = 1 - variaveis / r.vendas;
  return contribuicao > 0 ? r.custosFixos / contribuicao : 0;
}

/** Quanto falta vender no mês para chegar ao ponto de equilíbrio (nunca negativo). */
export function faltaVender(pe: number, vendidoNoMes: number): number {
  return Math.max(0, pe - vendidoNoMes);
}

/** Quanto vender por dia de atendimento que ainda resta no mês. */
export function vendaPorDia(falta: number, diasRestantes: number): number {
  return diasRestantes > 0 ? falta / diasRestantes : 0;
}

/** Variação em relação ao período anterior (0,12 = 12%). */
export function variacao(atual: number, anterior: number): number {
  return anterior !== 0 ? (atual - anterior) / Math.abs(anterior) : 0;
}
