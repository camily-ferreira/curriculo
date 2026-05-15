import React from "react";
import "./App.css";
import img1 from "./assets/eu.jpeg";

export default function App() {
  const sectionTitle = (title) => <h3>{title}</h3>;

  return (
    <div className="container">
      {/* Cabeçalho */}
      <header className="header">
        <img
          src={img1}
          alt="Foto de Camily Ferreira"
          className="profile-img"
        />

        <div>
          <h1>Camily Beatriz da Silva Pinto Ferreira</h1>

          <div className="contact">
            <p>📧 camily.ferreirap@gmail.com</p>
            <p>📱 (11) 97223-7505</p>
            <p>📍 Bragança Paulista - SP</p>
            <p>🔗 linkedin.com/in/camily-beatriz-809748229</p>
          </div>
        </div>
      </header>

      {/* Objetivo Profissional */}
      <section className="section">
        {sectionTitle("Objetivo Profissional")}
        <p>
          Atuar em empresas que valorizem minha formação em Administração e
          minha experiência em rotinas administrativas, atendimento ao cliente,
          vendas e controle de estoque, com interesse em crescimento nas áreas
          de tecnologia, administração e atendimento.
        </p>
      </section>

      {/* Resumo de Qualificações */}
      <section className="section">
        {sectionTitle("Resumo de Qualificações")}
        <ul>
          <li>
            +3 anos de experiência em atendimento, vendas e rotinas
            administrativas/logísticas.
          </li>
          <li>Domínio do Pacote Office e conhecimento do sistema TOTVS.</li>
          <li>Certificação CPA-10 (ANBIMA) válida até 2028.</li>
          <li>
            Boa comunicação, foco em metas e facilidade para trabalho em equipe.
          </li>
          <li>Perfil proativo, responsável e com aprendizado rápido.</li>
        </ul>
      </section>

      {/* Formação Acadêmica */}
      <section className="section">
        {sectionTitle("Formação Acadêmica")}

        <div className="card">
          <h4>Tecnologia em Análise e Desenvolvimento de Sistemas</h4>
          <span>
            Instituto Federal de Bragança Paulista — 2025 até 2028 (em andamento)
          </span>
        </div>

        <div className="card">
          <h4>Bacharelado em Administração de Empresas</h4>
          <span>
            Universidade São Francisco — Conclusão em Junho/2025
          </span>
        </div>
      </section>

      {/* Experiência Profissional */}
      <section className="section">
        {sectionTitle("Experiência Profissional")}

        <div className="card">
          <h4>Jovem Aprendiz — Santher</h4>
          <span>Nov/2023 – Mar/2025</span>
          <p>
            Atendimento interno, entrega de EPI's e suprimentos, controle de
            entrada e saída de estoque.
          </p>
        </div>

        <div className="card">
          <h4>Auxiliar de Vendas — OSG Sul Americana</h4>
          <span>Mar/2023 – Ago/2023</span>
          <p>
            Atendimento ao cliente, emissão de notas fiscais, follow-up de
            pedidos, controle de prazos e metas.
          </p>
        </div>

        <div className="card">
          <h4>Estagiária de Expedição — OSG Sul Americana</h4>
          <span>Mar/2022 – Fev/2023</span>
          <p>
            Organização de estoque, separação e envio de pedidos, inventário
            rotativo.
          </p>
        </div>

        <div className="card">
          <h4>Jovem Aprendiz — Pernambucanas</h4>
          <span>Mar/2021 – Fev/2022</span>
          <p>
            Apoio no setor de vendas, organização de mercadorias e oferta de
            produtos financeiros.
          </p>
        </div>
      </section>

      {/* Cursos e Certificações */}
      <section className="section">
        {sectionTitle("Cursos e Certificações")}
        <ul>
          <li>CPA-10 — ANBIMA (válida até 13/02/2028)</li>
          <li>Inglês — KNN Idiomas (84 horas)</li>
          <li>Comércio e Varejo — CIEE</li>
          <li>Vendas de Alto Impacto por Telefone — ABIMAQ (6 horas)</li>
        </ul>
      </section>

      {/* Competências */}
      <section className="section">
        {sectionTitle("Competências")}

        <div className="skills">
          <span>Pacote Office</span>
          <span>Excel</span>
          <span>PowerPoint</span>
          <span>Sistema TOTVS</span>
          <span>Atendimento ao Cliente</span>
          <span>Controle de Estoque</span>
          <span>Comunicação</span>
          <span>Trabalho em Equipe</span>
          <span>Organização</span>
          <span>Aprendizado Rápido</span>
        </div>
      </section>

      {/* Idiomas */}
      <section className="section">
        {sectionTitle("Idiomas")}
        <ul>
          <li>Português — Nativo</li>
          <li>Inglês — Básico (em desenvolvimento)</li>
        </ul>
      </section>
    </div>
  );
}