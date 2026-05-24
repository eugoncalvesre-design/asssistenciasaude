import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY;

if (!ANTHROPIC_KEY) {
  console.error("❌ ANTHROPIC_API_KEY não definida no .env");
  process.exit(1);
}

// ── Middlewares ───────────────────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "30mb" })); // suporta base64 de PDFs grandes

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: { error: "Muitas requisições. Aguarde 1 minuto." },
});
app.use("/api/", limiter);

// ── Helper: chamada à API Anthropic ──────────────────────
async function callAnthropic(body) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data;
}

// ── ROTA 1: Leitura dos documentos ───────────────────────
app.post("/api/read-docs", async (req, res) => {
  try {
    const { documents } = req.body; // [{ label, type, base64 }]

    if (!documents || documents.length === 0) {
      return res.json({ readings: "" });
    }

    const docBlocks = documents.slice(0, 5).map((d) => {
      if (d.type.startsWith("image/")) {
        return { type: "image", source: { type: "base64", media_type: d.type, data: d.base64 } };
      }
      return { type: "document", source: { type: "base64", media_type: "application/pdf", data: d.base64 } };
    });

    const labelsList = documents
      .slice(0, 5)
      .map((d, i) => `Documento ${i + 1}: ${d.label || d.name}`)
      .join("\n");

    const data = await callAnthropic({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2000,
      system: "Você é um assistente jurídico especializado em extrair informações de documentos médicos e jurídicos. Extraia e organize as informações relevantes de forma clara e objetiva.",
      messages: [{
        role: "user",
        content: [
          ...docBlocks,
          {
            type: "text",
            text: `Analise cada um dos ${documents.slice(0, 5).length} documento(s) acima e extraia as informações jurídica e clinicamente relevantes:\n${labelsList}\n\nPara cada documento informe:\n- Tipo do documento\n- Data de emissão\n- Emissor (médico, clínica, operadora, etc.)\n- CID / diagnóstico mencionado\n- Procedimento / tratamento mencionado\n- Valor financeiro (se houver)\n- Motivo de negativa (se for carta de negativa)\n- Conclusões ou prescrições relevantes\n- Qualquer informação crítica para uma ação judicial\n\nSeja preciso e use os dados literais do documento.`,
          },
        ],
      }],
    });

    const readings = data.content.find((c) => c.type === "text")?.text || "";
    res.json({ readings });
  } catch (err) {
    console.error("Erro /read-docs:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── ROTA 2: Análise jurídica completa ────────────────────
app.post("/api/analyze", async (req, res) => {
  try {
    const { prompt } = req.body;

    const data = await callAnthropic({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4000,
      system: "Você é um advogado especialista em direito do consumidor e planos de saúde no Brasil. Responda SEMPRE e SOMENTE com JSON válido, sem nenhum texto fora do JSON, sem markdown, sem backticks.",
      messages: [{ role: "user", content: prompt }],
    });

    const raw = data.content.find((c) => c.type === "text")?.text || "{}";
    const parsed = JSON.parse(raw.replace(/```json|```/g, "").trim());
    res.json(parsed);
  } catch (err) {
    console.error("Erro /analyze:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Health check ─────────────────────────────────────────
app.get("/api/health", (_, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`✅ JurisSaúde backend rodando em http://localhost:${PORT}`));
