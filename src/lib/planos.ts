// Valores dos planos: único lugar onde ficam.
export const PLANOS = {
  fluxa: { nome: "Fluxa", precoMensal: 90, diasGratis: 7, disponivel: true },
  fluxaWhatsapp: { nome: "Fluxa + WhatsApp", precoMensal: 119, diasGratis: 0, disponivel: false },
} as const;

export function formatarReais(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
