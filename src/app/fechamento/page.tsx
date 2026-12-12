import Link from "next/link";
import { AppShell, Barra } from "@/components/AppShell";
import { Icone } from "@/components/Icone";
import { MARCA } from "@/lib/marca";
import { empresa, maioresDespesasNovembro, novembro, resumoIA } from "@/lib/demo";
import { formatarPercentual, formatarReais, lucro, margem, pontoEquilibrio } from "@/lib/calculos";

export const metadata = { title: "Fechamento do mês · Fluxa" };

export default function Fechamento() {
  const l = lucro(novembro);
  const despesas = novembro.vendas - l;
  const maior = maioresDespesasNovembro[0].valor;

  return (
    <AppShell ativa="relatorios">
      <Link href="/relatorios" className="voltar">
        <Icone nome="voltar" /> Relatórios
      </Link>

      <div className="celebracao">
        <span className="circulo-verde"><Icone nome="check" tamanho={30} espessura={2.8} /></span>
        <h1>Fechamento de novembro pronto!</h1>
        <p className="rotulo">Mande para o contador ou para o sócio em um toque.</p>
      </div>

      <section className="cartao capa-pdf">
        <div className="capa-topo">
          <span className="iniciais amarela">{empresa.iniciais}</span>
          <div>
            <p className="forte">Fechamento de novembro</p>
            <p className="capa-sub">{empresa.nome} · 2026</p>
          </div>
        </div>
        <div className="capa-corpo pilha">
          <div className="grade-2">
            <div className="mini"><p className="rotulo">Receitas</p><p className="n forte texto-verde">{formatarReais(novembro.vendas)}</p></div>
            <div className="mini"><p className="rotulo">Despesas</p><p className="n forte texto-vermelho">{formatarReais(despesas)}</p></div>
            <div className="mini fundo-verde"><p className="rotulo">Lucro</p><p className="n forte texto-verde">{formatarReais(l)}</p></div>
            <div className="mini"><p className="rotulo">Margem</p><p className="n forte">{formatarPercentual(margem(novembro))}</p></div>
          </div>
          <div className="linha-valor borda-cima">
            <span className="rotulo">Ponto de equilíbrio</span>
            <strong className="n">{formatarReais(pontoEquilibrio(novembro))}</strong>
          </div>
          <p className="forte pequeno">5 maiores despesas</p>
          {maioresDespesasNovembro.map((d) => (
            <div key={d.nome} className="linha-ranking">
              <span className="rotulo">{d.nome}</span>
              <Barra pct={(d.valor / maior) * 100} cor="var(--vermelho)" />
              <span className="n forte pequeno">{formatarReais(d.valor)}</span>
            </div>
          ))}
          <div className="caixa-azul">
            <p className="forte texto-azul pequeno">Resumo do mês</p>
            <p className="pequeno">{resumoIA}</p>
          </div>
          <p className="feito-com">
            <img src={MARCA.logo.simbolo} alt="" width={30} height={14} /> Feito com <strong>{MARCA.nome}</strong>
          </p>
        </div>
      </section>

      <div className="pilha">
        <button className="botao-principal"><Icone nome="baixar" /> Baixar PDF</button>
        <div className="grade-2">
          <button className="botao-secundario">Enviar no WhatsApp</button>
          <button className="botao-secundario">Enviar por e-mail</button>
        </div>
        <a href="#" className="link centro">Ver todos os fechamentos</a>
      </div>
    </AppShell>
  );
}
