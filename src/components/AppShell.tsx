import Link from "next/link";
import type { ReactNode } from "react";
import { MARCA } from "@/lib/marca";
import { empresa } from "@/lib/demo";
import { Icone, type NomeIcone } from "./Icone";

export type Aba = "inicio" | "lancar" | "relatorios" | "contas" | "conta";

const abas: { id: Aba; rotulo: string; href: string; icone: NomeIcone }[] = [
  { id: "inicio", rotulo: "Início", href: "/inicio", icone: "inicio" },
  { id: "lancar", rotulo: "Lançar", href: "/lancar", icone: "lancar" },
  { id: "relatorios", rotulo: "Relatórios", href: "/relatorios", icone: "relatorios" },
  { id: "contas", rotulo: "Contas", href: "/em-breve", icone: "contas" },
  { id: "conta", rotulo: "Minha conta", href: "/em-breve", icone: "conta" },
];

export function AppShell({ ativa, children }: { ativa: Aba; children: ReactNode }) {
  return (
    <div className="app">
      <aside className="lateral">
        <Link href="/" className="marca">
          <img src={MARCA.logo.simbolo} alt="" width={56} height={26} />
          <span>{MARCA.nome}</span>
        </Link>
        <div className="empresa-cartao">
          <span className="iniciais">{empresa.iniciais}</span>
          <div>
            <strong>{empresa.nome}</strong>
            <small>Demonstração</small>
          </div>
        </div>
        <nav className="lateral-menu" aria-label="Menu principal">
          {abas.map((a) => (
            <Link key={a.id} href={a.href} className={a.id === ativa ? "ativa" : undefined} aria-current={a.id === ativa ? "page" : undefined}>
              <Icone nome={a.icone} />
              {a.rotulo}
            </Link>
          ))}
          <Link href="/fechamento">
            <Icone nome="fechamentos" />
            Fechamentos
          </Link>
        </nav>
      </aside>

      <div className="conteudo">
        <div className="faixa-demo">
          Você está vendo uma demonstração com dados de exemplo. <Link href="/">Sair da demonstração</Link>
        </div>
        <main className="pagina">{children}</main>
      </div>

      <nav className="barra-baixo" aria-label="Menu principal">
        {abas.map((a) => (
          <Link key={a.id} href={a.href} className={a.id === ativa ? "ativa" : undefined} aria-current={a.id === ativa ? "page" : undefined}>
            <span className="barra-icone">
              <Icone nome={a.icone} tamanho={22} />
            </span>
            {a.rotulo}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function Barra({ pct, cor }: { pct: number; cor: string }) {
  const largura = Math.max(0, Math.min(100, pct));
  return (
    <div className="barra">
      <div className="barra-preenchida" style={{ width: `${largura}%`, background: cor }} />
    </div>
  );
}
