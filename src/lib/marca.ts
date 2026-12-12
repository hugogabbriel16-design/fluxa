// Marca do Fluxa: nome, logo e cores.
// Só o dono do app muda estes valores, editando este arquivo.
// Não existe opção no site para o cliente trocar cores, tema, nome ou logo.

export const MARCA = {
  nome: "Fluxa",
  frase: "O financeiro da sua empresa resolvido em 5 minutos por mês.",
  logo: {
    simbolo: "/logo/fluxa-simbolo.png", // fundo transparente
    icone: "/icon-192.png", // quadrado, fundo azul-marinho
  },
  cores: {
    principal: "#1E40AF",
    escuro: "#172554",
    fundoIcone: "#0B1F3A",
    fundo: "#F3F6FB",
    borda: "#E3E9F3",
    acao: "#FFC82E", // botão principal de cada tela, com texto preto
    receita: "#0B9D6B",
    receitaTexto: "#087A53", // verde para texto pequeno (contraste)
    despesa: "#D94F3D",
    despesaTexto: "#B83A2B", // vermelho para texto pequeno (contraste)
    atencao: "#F5A623",
    fitaEscura: "#2563EB",
    fitaClara: "#38BDF8",
  },
} as const;
