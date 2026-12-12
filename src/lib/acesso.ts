// Quem usa o Fluxa sem assinatura (acesso gratuito do dono).
// Conferir SEMPRE no servidor, nunca no navegador.
// A senha é a que a pessoa escolhe no cadastro; nenhuma senha fica aqui.

const EMAILS_FIXOS = ["hugogms@hotmail.com"];

function normalizar(email: string): string {
  return email.trim().toLowerCase();
}

/** E-mails com acesso gratuito: os fixos acima + ACESSO_GRATUITO_EMAILS (separados por vírgula). */
export function emailsComAcessoGratuito(): string[] {
  const extras = (process.env.ACESSO_GRATUITO_EMAILS ?? "")
    .split(",")
    .map(normalizar)
    .filter(Boolean);
  return Array.from(new Set([...EMAILS_FIXOS.map(normalizar), ...extras]));
}

/**
 * Só libera depois que o e-mail foi confirmado (link de confirmação do Supabase).
 * Sem essa confirmação, qualquer pessoa poderia se cadastrar com o e-mail do dono.
 */
export function temAcessoGratuito(
  email: string | null | undefined,
  emailConfirmado: boolean,
): boolean {
  if (!email || !emailConfirmado) return false;
  return emailsComAcessoGratuito().includes(normalizar(email));
}
