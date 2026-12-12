// Dados de demonstração: uma padaria de exemplo. Nunca se misturam com contas reais.
import type { Resultado } from "./calculos";

export const empresa = {
  dono: "Hugo",
  nome: "Padaria Pão Dourado",
  iniciais: "PD",
  diaQueMaisVende: "sábado",
};

export const hoje = {
  rotulo: "sábado, 12 de dezembro",
  vendeu: 2184.5,
  gastou: 612.3,
};

/** Dezembro até agora (mês em andamento). */
export const dezembro = {
  receitas: 47120.36,
  despesas: 39845.1,
  diasDeAtendimentoRestantes: 16,
  variacaoMesmoDia: 0.06,
  semanas: [
    { rotulo: "Semana de 1 a 7", receitas: 27420.1, despesas: 24310.4 },
    { rotulo: "Semana de 8 a 12", receitas: 19700.26, despesas: 15534.7 },
  ],
  maioresDespesas: [
    { nome: "Funcionários", valor: 12600 },
    { nome: "Farinha e insumos", valor: 9840 },
    { nome: "Aluguel", valor: 6500 },
    { nome: "Leite e laticínios", valor: 3120.75 },
    { nome: "Energia", valor: 2318.4 },
  ],
  meta: { texto: "Vender R$ 75.000,00", valor: 75000 },
};

/** Novembro: último mês completo (usado no ponto de equilíbrio de dezembro). */
export const novembro: Resultado = {
  vendas: 74380,
  deducoes: 6214.9,
  custosVariaveis: 27932.4,
  custosFixos: 31540,
};

export const lucroOutubro = 7761.34;

export const lucroPorMes = [
  { mes: "jun", valor: 5120.4 },
  { mes: "jul", valor: 6010.15 },
  { mes: "ago", valor: 4880.9 },
  { mes: "set", valor: 6940 },
  { mes: "out", valor: 7761.34 },
  { mes: "nov", valor: 8692.7 },
];

export const maioresDespesasNovembro = [
  { nome: "Funcionários", valor: 18900 },
  { nome: "Farinha e insumos", valor: 14760 },
  { nome: "Aluguel", valor: 6500 },
  { nome: "Leite e laticínios", valor: 4980.3 },
  { nome: "Energia", valor: 3410 },
];

export type ItemConferencia = {
  nome: string;
  detalhe: string;
  categoria: string;
  certeza: number;
  valor: number; // positivo = receita, negativo = despesa
  banco: string;
};

export const paraConferir: ItemConferencia[] = [
  { nome: "Distribuidora Trigo Bom", detalhe: "28/11 · Pix enviado", categoria: "Farinha e insumos", certeza: 0.72, valor: -2340, banco: "SIC" },
  { nome: "PIX ENVIADO 0381", detalhe: "27/11 · Pix enviado", categoria: "Retirada do dono", certeza: 0.58, valor: -3000, banco: "SIC" },
  { nome: "IFOOD.COM REPASSE", detalhe: "25/11 · Crédito", categoria: "iFood", certeza: 0.95, valor: 4812.6, banco: "SIC" },
  { nome: "TAR PACOTE SERV", detalhe: "22/11 · Débito", categoria: "Tarifas do banco", certeza: 0.88, valor: -64.9, banco: "SIC" },
];

export const lancadosPelaIA = [
  { nome: "Pix de clientes de novembro", detalhe: "214 Pix", valor: 18430.2 },
  { nome: "Vendas no cartão", detalhe: "31 repasses da maquininha", valor: 29880.45 },
  { nome: "Repasses de apps", detalhe: "8 repasses · iFood e Rappi", valor: 9214.3 },
  { nome: "Parcela do empréstimo", detalhe: "Parcela 7 de 24", valor: -1850 },
];

export const resumoIA =
  "Hugo, seu lucro subiu 12% porque as vendas no iFood aumentaram e a farinha ficou no mesmo preço. A taxa da maquininha subiu para 4,2%: vale negociar. Novembro passou do ponto de equilíbrio no dia 22.";
