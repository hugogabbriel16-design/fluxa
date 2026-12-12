import Link from "next/link";
import { AppShell, Barra } from "@/components/AppShell";
import { Icone } from "@/components/Icone";
import { empresa, hoje, dezembro, novembro } from "@/lib/demo";
import { faltaVender, formatarPercentual, formatarReais, pontoEquilibrio, vendaPorDia } from "@/lib/calculos";

export const metadata = { title: "Início · Fluxa" };

export default function Inicio() {
  const pe = pontoEquilibrio(novembro);
  const falta = faltaVender(pe, dezembro.receitas);
  const porDia = vendaPorDia(falta, dezembro.diasDeAtendimentoRestantes);
  const pctPe = (dezembro.receitas / pe) * 100;
  const diferenca = dezembro.receitas - dezembro.despesas;
  const maiorSemana = Math.max(...dezembro.semanas.flatMap((s) => [s.receitas, s.despesas]));
  const maiorDespesa = dezembro.maioresDespesas[0].valor;
  const top2 = dezembro.maioresDespesas[0].valor + dezembro.maioresDespesas[1].valor;
  const pctMeta = dezembro.receitas / dezembro.meta.valor;
  const raio = 31;
  const circ = 2 * Math.PI * raio;

  return (
    <AppShell ativa="inicio">
      <header className="cabecalho">
        <span className="iniciais grande">{empresa.iniciais}</span>
        <div className="cabecalho-texto">
          <h1>Boa tarde, {empresa.dono}!</h1>
          <p>{empresa.nome}</p>
        </div>
        <button className="botao-icone" aria-label="Mostrar valores">
          <Icone nome="olho" />
        </button>
      </header>

      <div className="assistente">
        <Icone nome="brilho" tamanho={22} />
        <p>
          Você já passou de 80% do ponto de equilíbrio de dezembro. Vendendo {formatarReais(porDia)} por dia até o fim do mês, dezembro fecha no lucro.
        </p>
      </div>

      <div className="atalhos">
        <Link href="/lancar" className="botao-principal">
          <Icone nome="enviar" /> Enviar extrato
        </Link>
        <div className="grade-2">
          <button className="botao-secundario texto-verde">+ Receita</button>
          <button className="botao-secundario texto-vermelho">− Despesa</button>
        </div>
      </div>

      <Link href="/lancar" className="aviso-atencao">
        <span className="ponto-laranja" />
        <span className="aviso-texto">4 itens do extrato precisam de você</span>
        <span className="link">Conferir</span>
      </Link>

      <div className="grade-cartoes">
        <section className="cartao">
          <p className="rotulo">Resumo de hoje · {hoje.rotulo}</p>
          <p className="frase-grande">
            Hoje você vendeu <strong className="n texto-verde">{formatarReais(hoje.vendeu)}</strong> e gastou{" "}
            <strong className="n texto-vermelho">{formatarReais(hoje.gastou)}</strong>.
          </p>
          <p className="rotulo com-icone">
            <Icone nome="calendario" tamanho={16} /> Sua padaria vende mais no {empresa.diaQueMaisVende}.
          </p>
        </section>

        <section className="cartao pilha">
          <div className="linha-titulo">
            <h2>Ponto de equilíbrio</h2>
            <span className="selo selo-verde">Em dia</span>
          </div>
          <div>
            <p className="numero-grande n">{formatarReais(dezembro.receitas)}</p>
            <p className="rotulo n">vendidos de {formatarReais(pe)} necessários</p>
          </div>
          <Barra pct={pctPe} cor="var(--verde)" />
          <div className="grade-2">
            <div className="mini">
              <p className="rotulo">Falta vender</p>
              <p className="n forte">{formatarReais(falta)}</p>
            </div>
            <div className="mini">
              <p className="rotulo">Por dia ({dezembro.diasDeAtendimentoRestantes} dias)</p>
              <p className="n forte">{formatarReais(porDia)}</p>
            </div>
          </div>
        </section>

        <section className="cartao pilha">
          <h2>Fluxo de caixa de dezembro</h2>
          <div className="linha-valor">
            <span>Receitas</span>
            <strong className="n texto-verde">{formatarReais(dezembro.receitas)}</strong>
          </div>
          <div className="linha-valor">
            <span>Despesas</span>
            <strong className="n texto-vermelho">{formatarReais(dezembro.despesas)}</strong>
          </div>
          <hr />
          <div className="linha-valor">
            <span className="forte">Diferença</span>
            <strong className="n numero-medio">{formatarReais(diferenca)}</strong>
          </div>
          <p className="rotulo texto-verde forte">↑ {formatarPercentual(dezembro.variacaoMesmoDia, 0)} em relação ao mesmo dia de novembro</p>
          {dezembro.semanas.map((s) => (
            <div key={s.rotulo} className="pilha-pequena">
              <span className="rotulo">{s.rotulo}</span>
              <Barra pct={(s.receitas / maiorSemana) * 100} cor="var(--verde)" />
              <Barra pct={(s.despesas / maiorSemana) * 100} cor="var(--vermelho)" />
            </div>
          ))}
          <div className="legenda">
            <span><i style={{ background: "var(--verde)" }} />Receitas</span>
            <span><i style={{ background: "var(--vermelho)" }} />Despesas</span>
          </div>
        </section>

        <section className="cartao pilha">
          <h2>Maiores despesas</h2>
          {dezembro.maioresDespesas.map((d) => (
            <div key={d.nome} className="pilha-pequena">
              <div className="linha-valor">
                <span>{d.nome}</span>
                <span className="n forte">{formatarReais(d.valor)}</span>
              </div>
              <Barra pct={(d.valor / maiorDespesa) * 100} cor="var(--vermelho)" />
            </div>
          ))}
          <p className="rotulo">
            Funcionários e farinha somam {formatarPercentual(top2 / dezembro.despesas, 0)} das despesas do mês.
          </p>
        </section>

        <section className="cartao com-icone-grande">
          <span className="icone-fundo-laranja">
            <Icone nome="alerta" tamanho={18} />
          </span>
          <div>
            <p className="forte">A taxa da maquininha subiu</p>
            <p className="rotulo">Passou de 3,1% para 4,2% em novembro. Vale conversar com a operadora.</p>
          </div>
        </section>

        <section className="cartao com-icone-grande">
          <svg width="76" height="76" viewBox="0 0 76 76" role="img" aria-label={`${Math.round(pctMeta * 100)}% da meta`} style={{ flex: "none" }}>
            <circle cx="38" cy="38" r={raio} fill="none" stroke="#E8EDF5" strokeWidth="9" />
            <circle
              cx="38"
              cy="38"
              r={raio}
              fill="none"
              stroke="var(--azul)"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={`${circ * pctMeta} ${circ}`}
              transform="rotate(-90 38 38)"
            />
            <text x="38" y="43" textAnchor="middle" fontSize="16" fontWeight="800" fill="#172554">
              {Math.round(pctMeta * 100)}%
            </text>
          </svg>
          <div>
            <p className="rotulo">Meta de dezembro</p>
            <p className="forte n">{dezembro.meta.texto}</p>
            <p className="rotulo n">Faltam {formatarReais(dezembro.meta.valor - dezembro.receitas)}</p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
