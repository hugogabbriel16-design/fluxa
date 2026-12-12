import Link from "next/link";
import { MARCA } from "@/lib/marca";

export default function Entrar() {
  return (
    <div className="tela-login">
      <div className="login-topo">
        <img src={MARCA.logo.simbolo} alt="" width={170} height={78} />
        <h1>{MARCA.nome}</h1>
        <p>{MARCA.frase}</p>
      </div>
      <div className="login-folha">
        <label htmlFor="acesso">E-mail, CPF ou CNPJ</label>
        <input id="acesso" type="text" placeholder="Digite seu acesso" autoComplete="username" />
        <label htmlFor="senha">Senha</label>
        <input id="senha" type="password" placeholder="Sua senha" autoComplete="current-password" />
        <a href="#" className="link direita">Esqueci minha senha</a>
        <button type="button" className="botao-principal">Entrar</button>
        <p className="rotulo centro">O login chega na próxima fase. Por enquanto, veja a demonstração.</p>
        <Link href="/cadastro" className="botao-secundario">Criar minha conta</Link>
        <Link href="/inicio" className="link centro forte">Ver uma demonstração</Link>
      </div>
    </div>
  );
}
