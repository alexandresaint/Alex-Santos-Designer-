import { useState, useMemo } from "react";
import "./BudgetForm.css";

type ServiceType = "Arte Avulsa" | "Carrossel" | "Pacote";
type PacoteType = "Pacote Básico" | "Pacote Padrão" | "Pacote Premium";

export default function BudgetForm() {
  const [servico, setServico] = useState<ServiceType>("Arte Avulsa");
  const [quantidade, setQuantidade] = useState<number>(1);
  const [pacoteSelecionado, setPacoteSelecionado] = useState<PacoteType>("Pacote Padrão");
  const [contato, setContato] = useState<string>("");

  const valorTotal = useMemo(() => {
    if (servico === "Arte Avulsa") return quantidade * 55;

    if (servico === "Carrossel") {
      return 55 + (quantidade > 1 ? (quantidade - 1) * 10 : 0);
    }

    if (servico === "Pacote") {
      if (pacoteSelecionado === "Pacote Básico") return 220;
      if (pacoteSelecionado === "Pacote Padrão") return 420;
      if (pacoteSelecionado === "Pacote Premium") return 720;
    }

    return 0;
  }, [servico, quantidade, pacoteSelecionado]);

  function enviarWhatsApp() {
    if (!contato) {
      alert("Por favor, preencha o campo de E-mail ou WhatsApp! 😉");
      return;
    }

    const detalhes =
      servico === "Pacote"
        ? `Plano: ${pacoteSelecionado}`
        : servico === "Carrossel"
        ? `Slides: ${quantidade}`
        : `Quantidade: ${quantidade}`;

    const mensagem = `Olá! Vim pelo seu site e quero solicitar um orçamento:

Serviço: ${servico}
${detalhes}
Contato: ${contato}
Valor total: R$ ${valorTotal}`;

    const url = `https://wa.me/5585985443816?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  }

  return (
    <section className="budget-section" id="orcamento">
      <div className="budget-header">
        <h2>Vamos dar um upgrade no seu feed?</h2>
        <p>Preencha os dados abaixo e descubra o investimento para profissionalizar sua comunicação.</p>
      </div>

      <div className="budget-card">
        <div className="form-group">
          <label>Tipo de serviço</label>
          <div className="toggle-group">
            {(["Arte Avulsa", "Carrossel", "Pacote"] as ServiceType[]).map((tipo) => (
              <button
                key={tipo}
                className={`toggle-btn ${servico === tipo ? "active" : ""}`}
                onClick={() => setServico(tipo)}
              >
                {tipo}
              </button>
            ))}
          </div>
        </div>

        {servico === "Pacote" ? (
          <div className="form-group">
            <label>Escolha o Pacote</label>
            <select
              className="input-field"
              value={pacoteSelecionado}
              onChange={(e) => setPacoteSelecionado(e.target.value as PacoteType)}
            >
              <option value="Pacote Básico">Pacote Básico - R$ 220/mês</option>
              <option value="Pacote Padrão">Pacote Padrão - R$ 420/mês</option>
              <option value="Pacote Premium">Pacote Premium - R$ 720/mês</option>
            </select>
          </div>
        ) : (
          <div className="form-group">
            <label>{servico === "Carrossel" ? "Quantidade de Slides" : "Quantidade"}</label>
            <input
  type="number"
  min="1"
  max="10"
  value={quantidade}
  onChange={(e) => {
    const value = Math.min(10, Number(e.target.value));
    setQuantidade(value);
  }}
  className="input-field"
/>
          </div>
        )}

        <div className="form-group">
          <label>E-mail ou WhatsApp</label>
          <input
            type="text"
            placeholder="seu@email.com ou (99) 99999-9999"
            value={contato}
            onChange={(e) => setContato(e.target.value)}
            className="input-field"
          />
        </div>

        <div className="total-box">
          <span>Valor total:</span>
          <strong>R$ {valorTotal}</strong>
        </div>

        <button className="btn-primary w-full" onClick={enviarWhatsApp}>
          Enviar no WhatsApp
        </button>
      </div>
    </section>
  );
}