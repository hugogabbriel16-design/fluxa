"use client";

import Link from "next/link";
import { useState } from "react";
import { MARCA } from "@/lib/marca";
import { Icone } from "@/components/Icone";

const opcoes = [
  { id: "cafe", nome: "Cafeteria", exemplo: "Café, doces, salgados" },
  { id: "salao", nome: "Salão", exemplo: "Cortes, unhas, estética" },
  { id: "loja", nome: "Loja", exemplo: "Roupas, presentes, varejo" },
  { id: "bar", nome: "Bar ou restaurante", exemplo: "Comida e bebida" },
  { id: "outro", nome: "Outro", exemplo: "Escreva o seu" },
];

export default function Cadastro() {
  const [escolha, setEscolha] = useState("outro");
  const [outro, setOutro] = useState("Padaria");

  return (
    <div className="tela-cadastro">
      <div className="marca-linha">
        <img src={MARCA.logo.simbolo} alt="" width={48} height={22} />
        <span>{MARCA.nome}</span>
      </div>

      <div className="progresso-linha">
        <Link href="/" className="botao-icone" aria-label="Voltar">
          <Icone nome="voltar" />
        </Link>
        <div className="progresso">
          <span className="rotulo">Etapa 2 de 5</span>
          <div className="barra"><div className="barra-preenchida" style={{ width: "40%", background: "var(--azul)" }} /></div>
        </div>
      </div>

      <div>
        <h1>Qual é o seu negócio?</h1>
        <p className="rotulo grande">Assim já deixamos as categorias certas prontas para você.</p>
      </div>

      <div className="grade-2">
        {opcoes.map((o) => (
          <button
            key={o.id}
            type="button"
            className={`opcao ${o.id === escolha ? "opcao-ativa" : ""}`}
            aria-pressed={o.id === escolha}
            onClick={() => setEscolha(o.id)}
          >
            <span className="forte">{o.nome}</span>
            <span className="rotulo">{o.exemplo}</span>
          </button>
        ))}
      </div>

      {escolha === "outro" && (
        <div className="campo">
          <label htmlFor="seg">Qual?</label>
          <input id="seg" type="text" value={outro} onChange={(e: { target: { value: string } }) => setOutro(e.target.value)} />
        </div>
      )}

      <div className="espaco" />
      <Link href="/inicio" className="botao-principal">Continuar</Link>
      <p className="rotulo centro">Demonstração: as outras etapas chegam na próxima fase.</p>
    </div>
  );
}
