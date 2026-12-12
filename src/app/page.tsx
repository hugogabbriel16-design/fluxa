import { MARCA } from "@/lib/marca";
import { PLANOS, formatarReais } from "@/lib/planos";

const c = MARCA.cores;

const beneficios = [
  { titulo: "Envie o extrato", texto: "A IA lê o extrato do banco e faz os lançamentos por você." },
  { titulo: "Veja se tem lucro", texto: "Receitas, despesas, lucro e ponto de equilíbrio em palavras simples." },
  { titulo: "Feche o mês", texto: "Um PDF bonito para mandar ao contador ou ao sócio." },
];

export default function Inicio() {
  const plano = PLANOS.fluxa;
  return (
    <main>
      <section style={{ background: c.fundoIcone, color: "#fff", padding: "64px 20px 72px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 16 }}>
          <img src={MARCA.logo.simbolo} alt="" width={180} height={83} style={{ objectFit: "contain" }} />
          <h1 style={{ margin: 0, fontSize: "clamp(40px, 8vw, 64px)", fontWeight: 800, letterSpacing: "-0.03em" }}>{MARCA.nome}</h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#BFD0EE", maxWidth: 460 }}>{MARCA.frase}</p>
          <span style={{ marginTop: 8, display: "inline-flex", alignItems: "center", height: 52, padding: "0 24px", borderRadius: 14, background: c.acao, color: "#111", fontWeight: 700, fontSize: 16 }}>
            Em breve
          </span>
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {beneficios.map((b) => (
          <div key={b.titulo} style={{ background: "#fff", border: `1px solid ${c.borda}`, borderRadius: 16, padding: 20, boxShadow: "0 6px 16px rgba(23,37,84,.05)" }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{b.titulo}</h2>
            <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.5, color: "#52627E" }}>{b.texto}</p>
          </div>
        ))}
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px 64px", textAlign: "center" }}>
        <p className="n" style={{ margin: 0, fontSize: 16, color: "#52627E" }}>
          Plano {plano.nome}: <strong style={{ color: c.escuro }}>{formatarReais(plano.precoMensal)} por mês</strong>, com {plano.diasGratis} dias grátis na primeira assinatura.
        </p>
      </section>
    </main>
  );
}
