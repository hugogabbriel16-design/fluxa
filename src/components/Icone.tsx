export type NomeIcone =
  | "inicio"
  | "lancar"
  | "relatorios"
  | "contas"
  | "conta"
  | "fechamentos"
  | "enviar"
  | "baixar"
  | "olho"
  | "brilho"
  | "alerta"
  | "calendario"
  | "check"
  | "voltar"
  | "avancar"
  | "conversa";

const caminhos: Record<NomeIcone, string[]> = {
  inicio: ["M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"],
  lancar: ["M12 8v8M8 12h8", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"],
  relatorios: ["M4 20V11M10 20V5M16 20v-6M21 20H3"],
  contas: ["M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z", "M2 10h20"],
  conta: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M4 21a8 8 0 0 1 16 0"],
  fechamentos: ["M7 3h10v18l-5-3-5 3z"],
  enviar: ["M12 16V4M7 9l5-5 5 5", "M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"],
  baixar: ["M12 4v12M7 11l5 5 5-5", "M4 20h16"],
  olho: ["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  brilho: ["M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"],
  alerta: ["M12 9v4M12 17h.01", "M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"],
  calendario: ["M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "M3 10h18M8 3v4M16 3v4"],
  check: ["M5 12l5 5 9-10"],
  voltar: ["M15 6l-6 6 6 6"],
  avancar: ["M9 6l6 6-6 6"],
  conversa: ["M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"],
};

export function Icone({ nome, tamanho = 20, espessura = 2 }: { nome: NomeIcone; tamanho?: number; espessura?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={espessura}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: "none" }}
    >
      {caminhos[nome].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
