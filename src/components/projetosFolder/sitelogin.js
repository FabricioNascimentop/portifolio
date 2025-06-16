'use client';
import Image from 'next/image';
import { useState } from 'react';

export default function SiteLoginCard({ lang }) {
  return (
    <div
      className={`CardProject`}>
      <Image alt='SiteLogin logo e imagem' src={"/SiteLogin.png"} width={250} height={125} />
      <div className="textoCardProject">
        <h3>SiteLogin</h3>

          <>
            <p>
              Sistema de autenticação seguro e escalável em Flask + SQLAlchemy + PostgreSQL: cadastro, login e recuperação de senha via e-mail, com validação avançada e criptografia robusta, tudo em arquitetura modular e seguindo melhores práticas de segurança.
            </p>


            <div>
              <h3>
                Habilidades demonstradas
              </h3>
                <ul>
                  <li>Validação e sanitização robusta de dados de entrada do usuário</li>
                  <li>Implementação de autenticação e gerenciamento de sessões seguras</li>
                  <li>Criptografia de senhas com PBKDF2 (Werkzeug) e armazenamento seguro</li>
                  <li>Fluxo de recuperação de senha via e-mail usando tokens temporários</li>
                  <li>Tratamento de erros, rollback de transações e feedback com mensagens flash</li>
                </ul>
            </div>

            <div>
              <h3>Tecnologias utilizadas</h3>
                <ul>
                  <li>Python, Flask e Flask-WTF para gerenciamento de rotas e formulários</li>
                  <li>SQLAlchemy como ORM e migrações de modelo</li>
                  <li>PostgreSQL como banco de dados relacional confiável</li>
                  <li>Biblioteca SMTP (smtplib ou similar) para envio automatizado de e-mails</li>
                  <li>dotenv para configuração de variáveis de ambiente e credenciais</li>
                </ul>
            </div>
          </>
      </div>
    </div>
  );
}
