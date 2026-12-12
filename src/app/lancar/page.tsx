import { AppShell } from "@/components/AppShell";
import { Icone } from "@/components/Icone";
import { lancadosPelaIA, paraConferir } from "@/lib/demo";
import { formatarPercentual, formatarReais } from "@/lib/calculos";

export const metadata = { title: "Lançar · Fluxa" };

function valorComSinal(v: number) {
  return (v >= 0 ? "+ " : "− ") + formatarReais(Math.abs(v));
}

export default function Lancar() {
  return (
    <AppShell ativa="lancar">
      <h1 className="titulo-pagina">Lançar</h1>

      <section className="destaque-azul">
        <p className="destaque-titulo">Envie o extrato e a IA faz os lançamentos por você</p>
        <p className="destaque-texto">PDF, foto, CSV ou OFX. Se o PDF tiver senha, pedimos na hora e não guardamos.</p>
        <button className="botao-principal">
          <Icone nome="enviar" /> Enviar extrato ou fatura
        </button>
      </section>

      <div className="grade-cartoes">
        <section className="cartao pilha">
          <div className="linha-titulo-esq">
            <span className="etiqueta-banco">SIC</span>
            <span className="forte">Extrato de novembro lido</span>
          </div>
          <div className="etapas">
            {["Lendo o arquivo", "Separando receitas e despesas", "Procurando duplicados"].map((e) => (
              <span key={e} className="etapa">
                <span className="texto-verde"><Icone nome="check" tamanho={16} espessura={2.6} /></span>
                {e}
              </span>
            ))}
          </div>
          <div className="grade-3">
            <div className="mini fundo-verde"><p className="numero-medio n texto-verde">38</p><p className="rotulo">lançados sozinhos</p></div>
            <div className="mini fundo-laranja"><p className="numero-medio n texto-laranja">4</p><p className="rotulo">precisam de você</p></div>
            <div className="mini"><p className="numero-medio n">2</p><p className="rotulo">duplicados</p></div>
          </div>
        </section>
      </div>

      <div className="linha-titulo">
        <h2 className="subtitulo">Para conferir</h2>
        <div className="botoes-linha">
          <button className="pilula pilula-ativa">Só pendentes</button>
          <button className="pilula">Aprovar todos</button>
        </div>
      </div>

      <div className="grade-cartoes">
        {paraConferir.map((it) => (
          <section key={it.nome} className="cartao pilha">
            <div className="linha-item">
              <span className="etiqueta-banco">{it.banco}</span>
              <div className="item-texto">
                <p className="forte quebra">{it.nome}</p>
                <p className="rotulo n">{it.detalhe}</p>
              </div>
              <span className={`n forte sem-quebra ${it.valor >= 0 ? "texto-verde" : "texto-vermelho"}`}>{valorComSinal(it.valor)}</span>
            </div>
            <div className="linha-titulo-esq">
              <span className="chip">{it.categoria}</span>
              <span className="rotulo n">Certeza da IA: {formatarPercentual(it.certeza, 0)}</span>
            </div>
            <div className="acoes-item">
              <button className="botao-secundario">Editar</button>
              <button className="botao-secundario texto-vermelho">Excluir</button>
              <button className="botao-verde">Aprovar</button>
            </div>
          </section>
        ))}
      </div>

      <h2 className="subtitulo">Lançados pela IA</h2>
      <section className="cartao lista">
        {lancadosPelaIA.map((g) => (
          <div key={g.nome} className="lista-linha">
            <div className="item-texto">
              <p className="forte">{g.nome}</p>
              <p className="rotulo">{g.detalhe}</p>
            </div>
            <div className="alinha-direita">
              <p className={`n forte ${g.valor >= 0 ? "texto-verde" : "texto-vermelho"}`}>{valorComSinal(g.valor)}</p>
              <a href="#" className="link pequeno">Ver detalhes</a>
            </div>
          </div>
        ))}
      </section>

      <div className="caixa-cinza">
        <div className="item-texto">
          <p className="forte">2 duplicados ficaram de fora</p>
          <p className="rotulo">Mesma data, valor e tipo de um lançamento que já existe.</p>
        </div>
        <button className="botao-secundario texto-azul">Lançar mesmo assim</button>
      </div>

      <div className="pilha centro">
        <button className="botao-secundario largo">Lançar o que não aparece no extrato</button>
        <a href="#" className="link">Quero registrar anos anteriores</a>
      </div>
    </AppShell>
  );
}
