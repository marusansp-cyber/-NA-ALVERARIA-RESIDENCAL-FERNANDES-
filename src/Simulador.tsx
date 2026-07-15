import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import jsPDF from "jspdf";

function formatBRL(v: number) {
  if (isNaN(v)) v = 0;
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

interface ChartData {
  mes: string;
  saldo: number;
}

export default function Simulador() {
  const [valorImovel, setValorImovel] = useState<number>(300000);
  const [entradaPct, setEntradaPct] = useState<number>(25);
  const [parcelas, setParcelas] = useState<number>(48);

  const valorEntrada = useMemo(
    () => (valorImovel * entradaPct) / 100,
    [valorImovel, entradaPct],
  );
  const financiado = useMemo(
    () => Math.max(0, valorImovel - valorEntrada),
    [valorImovel, valorEntrada],
  );
  const isInvalidEntrada = parcelas > 48 && entradaPct < 20;

  const juros = useMemo(() => {
    return parcelas <= 48 ? 0 : 8.5; // Example dynamic interest
  }, [parcelas]);

  const { resultado, chartData } = useMemo(() => {
    let currentJuros = juros;
    let validEntradaPct = entradaPct;

    if (parcelas <= 48) {
      currentJuros = 0;
    } else {
      currentJuros = 8.5; // 8.5% ao ano como exemplo de juros se > 48x
      if (entradaPct < 20) {
        validEntradaPct = 20; // força mínimo 20%
      }
    }

    const entrada = (valorImovel * validEntradaPct) / 100;
    const fin = Math.max(0, valorImovel - entrada);

    const i = currentJuros / 100 / 12; // juros mensal
    const n = parcelas;

    let parc = 0;
    if (i === 0) {
      parc = fin / n;
    } else {
      parc = fin * (i / (1 - Math.pow(1 + i, -n)));
    }

    // Gerar gráfico
    const data: ChartData[] = [];
    let saldoDev = fin;
    for (let mes = 1; mes <= n; mes++) {
      if (i > 0) {
        const jurosMes = saldoDev * i;
        const amort = parc - jurosMes;
        saldoDev -= amort;
      } else {
        saldoDev -= parc;
      }
      if (saldoDev < 0) saldoDev = 0;
      if (mes % Math.max(1, Math.floor(n / 10)) === 0 || mes === n) {
        data.push({
          mes: `${mes}º`,
          saldo: parseFloat(saldoDev.toFixed(2)),
        });
      }
    }

    return { resultado: parseFloat(parc.toFixed(2)), chartData: data };
  }, [valorImovel, entradaPct, parcelas, juros]);

  const handleDownload = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Simulação de Financiamento - Residencial", 20, 20);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Valor do Imóvel: ${formatBRL(valorImovel)}`, 20, 40);
    doc.text(`Entrada (${entradaPct}%): ${formatBRL(valorEntrada)}`, 20, 50);
    doc.text(`Valor Financiado: ${formatBRL(financiado)}`, 20, 60);
    doc.text(`Número de Parcelas: ${parcelas}x`, 20, 70);
    doc.text(`Taxa de Juros Anual: ${juros}% a.a.`, 20, 80);

    doc.setFont("helvetica", "bold");
    doc.text(`Valor da Parcela Estimada: ${formatBRL(resultado)}`, 20, 100);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("*Simulação estimativa utilizando Tabela Price.", 20, 120);

    doc.save("simulacao-parcelas.pdf");
  };

  return (
    <div
      className="sim-wrap"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "40px",
      }}
    >
      <div className="sim-form">
        <div className="field" style={{ marginBottom: "20px" }}>
          <label
            htmlFor="valorImovel"
            style={{
              display: "block",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "var(--muted)",
              marginBottom: "8px",
            }}
          >
            Valor do imóvel (R$)
          </label>
          <input
            type="number"
            id="valorImovel"
            min="0"
            step="0.01"
            value={valorImovel}
            onChange={(e) => setValorImovel(Number(e.target.value))}
            style={{
              width: "100%",
              padding: "12px 16px",
              background: "var(--bg)",
              border: "1px solid var(--line)",
              borderRadius: "var(--radius)",
              color: "var(--text)",
            }}
          />
        </div>

        <div
          className="field-row"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          <div className="field">
            <label
              htmlFor="entradaPct"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--muted)",
                marginBottom: "8px",
              }}
            >
              Entrada (%)
            </label>
            <input
              type="number"
              id="entradaPct"
              min="0"
              max="100"
              step="1"
              value={entradaPct}
              onChange={(e) => setEntradaPct(Number(e.target.value))}
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "var(--bg)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius)",
                color: "var(--text)",
                borderColor: isInvalidEntrada ? "red" : "var(--line)",
              }}
            />
            {isInvalidEntrada && (
              <span
                style={{
                  color: "red",
                  fontSize: "0.75rem",
                  marginTop: "4px",
                  display: "block",
                }}
              >
                Entrada mínima de 20% p/ mais de 48x
              </span>
            )}
            <span
              style={{
                color: "var(--gold)",
                fontSize: "0.85rem",
                marginTop: "6px",
                display: "block",
                fontWeight: 600,
              }}
            >
              = {formatBRL(valorEntrada)}
            </span>
          </div>
          <div className="field">
            <label
              htmlFor="jurosAno"
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: 600,
                color: "var(--muted)",
                marginBottom: "8px",
              }}
            >
              Juros anual (%)
            </label>
            <input
              type="number"
              id="jurosAno"
              value={juros}
              readOnly
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--line)",
                borderRadius: "var(--radius)",
                color: "var(--muted)",
                cursor: "not-allowed",
              }}
            />
          </div>
        </div>

        <div className="field" style={{ marginBottom: "20px" }}>
          <label
            htmlFor="parcelasRange"
            style={{
              display: "block",
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "var(--muted)",
              marginBottom: "8px",
            }}
          >
            Número de parcelas (meses)
          </label>
          <div
            className="range-wrap"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "10px",
            }}
          >
            <input
              type="range"
              id="parcelasRange"
              min="12"
              max="90"
              step="1"
              value={parcelas}
              onChange={(e) => setParcelas(Number(e.target.value))}
              style={{ flex: 1 }}
            />
            <span
              className="range-val"
              style={{ fontWeight: "bold", width: "40px", textAlign: "right" }}
            >
              {parcelas}x
            </span>
          </div>
          <input
            type="number"
            min="12"
            max="90"
            step="1"
            value={parcelas}
            onChange={(e) => setParcelas(Number(e.target.value))}
            style={{
              width: "100%",
              padding: "12px 16px",
              background: "var(--bg)",
              border: "1px solid var(--line)",
              borderRadius: "var(--radius)",
              color: "var(--text)",
            }}
          />
        </div>
      </div>

      <div
        className="sim-result"
        style={{
          background: "var(--bg)",
          border: "1px solid var(--line)",
          borderRadius: "var(--radius)",
          padding: "32px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <p
          className="label"
          style={{
            fontSize: "0.75rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--muted)",
            marginBottom: "12px",
          }}
        >
          Valor estimado da parcela
        </p>

        <div
          style={{
            height: "50px",
            marginBottom: "16px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <AnimatePresence mode="popLayout">
            <motion.p
              key={resultado}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="value"
              style={{
                fontFamily: '"Inter", sans-serif',
                fontSize: "clamp(2rem, 4vw, 2.5rem)",
                fontWeight: 800,
                color: "var(--text)",
                margin: 0,
              }}
            >
              {formatBRL(resultado)}
            </motion.p>
          </AnimatePresence>
        </div>

        <p
          className="detail"
          style={{
            fontSize: "0.875rem",
            color: "var(--muted)",
            background: "var(--surface)",
            padding: "16px",
            borderRadius: "8px",
            border: "1px solid var(--line)",
            marginBottom: "24px",
          }}
        >
          Imóvel: <strong>{formatBRL(valorImovel)}</strong> &nbsp;•&nbsp;
          Entrada ({entradaPct}%): <strong>{formatBRL(valorEntrada)}</strong>
          <br />
          Financiado: <strong>{formatBRL(financiado)}</strong> em{" "}
          <strong>{parcelas}x</strong> a {juros}% a.a.
        </p>

        <div style={{ height: "180px", width: "100%", marginBottom: "24px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.1)"
                vertical={false}
              />
              <XAxis
                dataKey="mes"
                stroke="var(--muted)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                formatter={(value: number) => formatBRL(value)}
                labelStyle={{ color: "#000" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
              />
              <Bar dataKey="saldo" fill="var(--gold)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <button
          onClick={handleDownload}
          style={{
            width: "100%",
            padding: "14px 24px",
            background: "var(--gold)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius)",
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Baixar Simulação (PDF)
        </button>
      </div>
    </div>
  );
}
