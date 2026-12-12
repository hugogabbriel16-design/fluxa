import Link from "next/link";
import { AppShell, Barra } from "@/components/AppShell";
import { Icone } from "@/components/Icone";
import { lucroOutubro, lucroPorMes, novembro } from "@/lib/demo";
import { formatarPercentual, formatarReais, lucro, margem, variacao } from "@/lib/calculos";

export const metadata = { title: "Relatórios · Fluxa" };

export default function Relatorios() {
  const l = lucro(novembro);
  const m = margem(novembro);
  const v = variacao(l, lucroOutubro);
  const maiorMes = Math.max(...lucroPorMes.map((x) => x.valor));
  const linhas = [
    { nome: "Vendas", valor: novembro.vendas, cor: "var(--verde)", classe: "texto-verde", sinal: "" },
    { nome: "Taxas de maquininha, apps e impostos", valor: novembro.deducoes, cor: "var(--vermelho)", classe: "texto-vermelho", sinal: "− " },
    { nome: "Custos que crescem com as vendas", valor: novembro.custosVariaveis, cor: "var(--vermelho)", classe: "texto-vermelho", sinal: "− " },
    { nome: "Custos que você paga todo mês", valor: novembro.custosFixos, cor: "var(--vermelho)", classe: "texto-vermelho", sinal: "− " },
  ];

  return (
    <AppShell ativa="relatorios">
      <h1 className="titulo-pagina">Relatórios</h1>

      <div className="segmentado" role="group" aria-label="Período">
        <button className="ativo">Mês</button>
        <button>Ano</button>
        <button>Período</button>
      </div>
      <div className="seletor-mes">
        <button className="botao-icone" aria-label="Mês anterior"><Icone nome="voltar" /></button>
        <span className="forte titulo-mes">Novembro de 2026</span>
        <button className="botao-icone" aria-label="Próximo mês"><Icone nome="avancar" /></button>
      </div>

      <div className="assistente compacto">
        <Icone nome="brilho" />
        <span className="aviso-texto">3 sugestões para melhorar seu lucro</span>
        <a href="#" className="link">Ver</a>
        <a href="#" className="link">Perguntar</a>
      </div>

      <div className="abas" role="tablist">
        {["Resultado", "Equilíbrio", "Gastos", "Evolução", "Extrato"].map((a, i) => (
          <button key={a} role="tab" aria-selected={i === 0} className={i === 0 ? "ativa" : undefined}>{a}</button>
        ))}
      </div>

      <div className="grade-cartoes">
        <section className="cartao pilha">
          <p className="rotulo">Lucro de novembro</p>
          <p className="numero-enorme n texto-verde-forte">{formatarReais(l)}</p>
          <div className="linha-titulo-esq">
            <span className="selo selo-verde n">↑ {formatarPercentual(v, 0)} vs outubro</span>
            <span className="rotulo n">Margem de {formatarPercentual(m)}</span>
          </div>
        </section>

        <section className="cartao pilha">
          <h2>Como chegamos nesse lucro</h2>
          {linhas.map((x) => (
            <div key={x.nome} className="pilha-pequena">
              <div className="linha-valor">
                <span>{x.sinal}{x.nome}</span>
                <strong className={`n sem-quebra ${x.classe}`}>{formatarReais(x.valor)}</strong>
              </div>
              <Barra pct={(x.valor / novembro.vendas) * 100} cor={x.cor} />
            </div>
          ))}
          <hr />
          <div className="linha-valor">
            <span className="forte">= Lucro</span>
            <strong className="n numero-medio texto-verde">{formatarReais(l)}</strong>
          </div>
          <button className="botao-azul-claro">
            <Icone nome="conversa" tamanho={18} /> Explicar meu resultado
          </button>
        </section>

        <section className="cartao pilha">
          <div className="linha-titulo">
            <h2>Lucro mês a mês</h2>
            <span className="rotulo">últimos 6 meses</span>
          </div>
          <div className="colunas">
            {lucroPorMes.map((x, i) => (
              <div key={x.mes} className="coluna">
                <div
                  className="coluna-barra"
                  title={formatarReais(x.valor)}
                  style={{ height: `${(x.valor / maiorMes) * 100}%`, background: i === lucroPorMes.length - 1 ? "var(--azul)" : "#B9C8EE" }}
                />
                <span className="rotulo">{x.mes}</span>
              </div>
            ))}
          </div>
          <p className="rotulo">Novembro foi o melhor mês dos últimos seis.</p>
        </section>
      </div>

      <div className="pilha">
        <Link href="/fechamento" className="botao-principal">Gerar fechamento do mês</Link>
        <div className="grade-2">
          <button className="botao-secundario">Baixar Excel</button>
          <button className="botao-secundario">Imprimir ou PDF</button>
        </div>
      </div>
    </AppShell>
  );
}
