import Link from "next/link";
import { AppShell } from "@/components/AppShell";

export const metadata = { title: "Em breve · Fluxa" };

export default function EmBreve() {
  return (
    <AppShell ativa="conta">
      <section className="cartao vazio">
        <h1>Esta tela chega em breve</h1>
        <p className="rotulo">Contas e Minha conta entram nas próximas fases do Fluxa.</p>
        <Link href="/inicio" className="botao-principal">Voltar para o Início</Link>
      </section>
    </AppShell>
  );
}
