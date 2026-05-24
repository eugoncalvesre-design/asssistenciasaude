import { useState, useRef, useEffect, useCallback } from "react";

const STEPS = [
  { id: 1, label: "Paciente & Plano", icon: "👤" },
  { id: 2, label: "Diagnóstico", icon: "🏥" },
  { id: 3, label: "Histórico", icon: "📋" },
  { id: 4, label: "Negativas", icon: "🚫" },
  { id: 5, label: "Documentos", icon: "📎" },
  { id: 6, label: "Análise IA", icon: "⚖️" },
];

const CONDITION_CATEGORIES = [
  { label: "Transtorno do Espectro Autista (TEA)", value: "TEA" },
  { label: "Oncologia / Câncer", value: "ONCOLOGIA" },
  { label: "Doenças Raras / Órfãs", value: "RARAS" },
  { label: "Saúde Mental / Psiquiatria", value: "SAUDE_MENTAL" },
  { label: "Cardiologia / Doenças Cardíacas", value: "CARDIOLOGIA" },
  { label: "Ortopedia / Aparelho Locomotor", value: "ORTOPEDIA" },
  { label: "Neurologia", value: "NEUROLOGIA" },
  { label: "Nefrologia / Doenças Renais", value: "NEFROLOGIA" },
  { label: "Endocrinologia / Diabetes", value: "ENDOCRINOLOGIA" },
  { label: "Gastroenterologia / Hepatologia", value: "GASTRO" },
  { label: "Oftalmologia", value: "OFTALMO" },
  { label: "Dermatologia", value: "DERMATO" },
  { label: "Reumatologia / Doenças Autoimunes", value: "REUMA" },
  { label: "Pediatria / Doenças Infantis", value: "PEDIATRIA" },
  { label: "Ginecologia / Reprodução Assistida", value: "GINECO" },
  { label: "Pneumologia / Doenças Respiratórias", value: "PNEUMO" },
  { label: "Infectologia / HIV / Hepatites", value: "INFECTO" },
  { label: "Transplante de Órgãos", value: "TRANSPLANTE" },
  { label: "Cuidados Paliativos / Home Care", value: "PALIATIVOS" },
  { label: "Outra doença / condição", value: "OUTRO" },
];

const PROCEDURES_BY_CATEGORY = {
  TEA: [
    "ABA (Análise do Comportamento Aplicada)",
    "Fonoaudiologia",
    "Terapia Ocupacional",
    "Psicologia / Psicoterapia",
    "Neuropsicologia",
    "Musicoterapia / Arteterapia",
    "Hidroterapia",
    "Equoterapia",
    "Neuropediatria",
    "Psiquiatria Infantil",
    "CAPS Infantojuvenil",
    "Hospital Dia / Internação",
    "Avaliação multidisciplinar",
    "Dispositivos de CAA (comunicação alternativa)",
  ],
  ONCOLOGIA: [
    "Quimioterapia",
    "Radioterapia",
    "Imunoterapia / Imunoterápicos",
    "Terapia-alvo / Medicamento oncológico",
    "Cirurgia oncológica",
    "Transplante de medula óssea",
    "Hormonioterapia",
    "Cuidados paliativos oncológicos",
    "Exames PET-CT / Cintilografia",
    "Biopsia / Anatomopatológico",
    "Oncogenética / Teste genético",
    "Medicamento de alto custo (off-label)",
    "Reconstrução mamária",
    "Internação em clínica oncológica",
  ],
  RARAS: [
    "Terapia de reposição enzimática",
    "Terapia gênica",
    "Medicamento órfão / ultra-orphan",
    "Fisioterapia respiratória",
    "Ventilação mecânica domiciliar",
    "Suporte nutricional especial",
    "Avaliação em centro de referência",
    "Órteses e próteses especializadas",
    "Cuidados multidisciplinares especializados",
  ],
  SAUDE_MENTAL: [
    "Psicoterapia / Psicanálise",
    "Psiquiatria (consultas)",
    "Internação psiquiátrica",
    "Hospital Dia psiquiátrico",
    "CAPS (Centro de Atenção Psicossocial)",
    "Eletroconvulsoterapia (ECT)",
    "Estimulação magnética transcraniana (EMT)",
    "Medicamento psicotrópico",
    "Reabilitação psicossocial",
    "Transtorno alimentar — internação",
    "Dependência química — tratamento",
  ],
  CARDIOLOGIA: [
    "Cirurgia cardíaca (ponte de safena, valva, etc.)",
    "Cateterismo / Angioplastia",
    "Implante de stent",
    "Marca-passo / Desfibrilador implantável",
    "Ablação cardíaca",
    "Holter / MAPA / Ecocardiograma",
    "Ressonância cardíaca",
    "Reabilitação cardíaca",
    "Medicamento cardiológico de alto custo",
    "Transplante cardíaco",
  ],
  ORTOPEDIA: [
    "Cirurgia ortopédica",
    "Prótese de quadril / joelho / ombro",
    "Artroscopia",
    "Fixação de fratura (materiais de síntese)",
    "Fisioterapia pós-operatória",
    "Órtese / dispositivo adaptativo",
    "Tratamento de escoliose",
    "Exame de densitometria óssea",
    "Infiltração / Viscossuplementação",
  ],
  NEUROLOGIA: [
    "Cirurgia neurológica",
    "Estimulação cerebral profunda (DBS)",
    "Botulina terapêutica",
    "Fisioterapia neurológica",
    "Fonoaudiologia neurológica",
    "Terapia Ocupacional neurológica",
    "Ressonância de crânio / coluna",
    "EEG / Videoeletroencefalograma",
    "Medicamento antiepiléptico de alto custo",
    "Tratamento para esclerose múltipla",
    "Tratamento para ELA",
  ],
  NEFROLOGIA: [
    "Hemodiálise",
    "Diálise peritoneal",
    "Transplante renal",
    "Acesso vascular (fístula AV)",
    "Eritropoetina / EPO",
    "Medicamento imunossupressor",
  ],
  ENDOCRINOLOGIA: [
    "Bomba de insulina",
    "Monitor contínuo de glicose (CGM / Libre)",
    "Medicamento antidiabético de alto custo",
    "Hormônio do crescimento (GH)",
    "Cirurgia bariátrica",
    "Tratamento para hipotireoidismo / hipertireoidismo",
    "Exames laboratoriais endocrinológicos",
  ],
  GASTRO: [
    "Endoscopia / Colonoscopia",
    "Cirurgia bariátrica / metabólica",
    "Transplante hepático",
    "Medicamento para hepatite C",
    "Biológico para Crohn / Colite",
    "Nutrição parenteral / enteral",
    "CPRE / Ecoendoscopia",
  ],
  OFTALMO: [
    "Injeção intravítrea (DMRI / Lucentis / Eylea)",
    "Cirurgia de catarata",
    "Cirurgia de glaucoma",
    "Vitrectomia",
    "Fotocoagulação a laser",
    "Transplante de córnea",
    "Exames: OCT / Angiofluoresceinografia",
  ],
  DERMATO: [
    "Biológico para psoríase / psoríase artropática",
    "Fototerapia (PUVA / UVB)",
    "Imunobiológico para dermatite atópica",
    "Cirurgia dermatológica oncológica",
    "Tratamento para vitiligo",
  ],
  REUMA: [
    "Biológico (anti-TNF, IL-6, IL-17, JAK)",
    "Infusão de imunobiológico",
    "Fisioterapia reumatológica",
    "Exames de imagem (RNM articular)",
    "Medicamento DMARD de alto custo",
  ],
  PEDIATRIA: [
    "Vacina fora do calendário básico",
    "Nutrição enteral pediátrica",
    "Fisioterapia pediátrica",
    "Fonoaudiologia pediátrica",
    "Cirurgia pediátrica de alta complexidade",
    "UTI neonatal / pediátrica",
    "Medicamento pediátrico de alto custo",
  ],
  GINECO: [
    "Fertilização in vitro (FIV)",
    "Inseminação artificial",
    "Criopreservação de gametas",
    "Cirurgia ginecológica",
    "Tratamento para endometriose",
    "Medicamento para infertilidade",
    "Parto / Cesárea (negativa de cobertura)",
  ],
  PNEUMO: [
    "Oxigenoterapia domiciliar",
    "CPAP / BiPAP",
    "Ventilação mecânica domiciliar",
    "Medicamento para DPOC / fibrose pulmonar",
    "Biológico para asma grave",
    "Espirometria / Polissonografia",
    "Transplante pulmonar",
  ],
  INFECTO: [
    "Antirretroviral de alto custo",
    "Tratamento para hepatite B / C",
    "Profilaxia PrEP / PEP",
    "Internação para infecção grave",
    "Imunoglobulina EV",
  ],
  TRANSPLANTE: [
    "Transplante de órgão sólido",
    "Transplante de medula óssea / CTH",
    "Imunossupressor pós-transplante",
    "Acompanhamento pós-transplante",
    "Biópsia de rejeição",
  ],
  PALIATIVOS: [
    "Home Care (assistência domiciliar)",
    "UTI domiciliar",
    "Cuidados paliativos multiprofissionais",
    "Internação em clínica de longa permanência",
    "Suporte nutricional domiciliar",
    "Equipamento (cama hospitalar, concentrador O2)",
  ],
  OUTRO: [
    "Consulta com especialista",
    "Exame de imagem (RM, TC, PET-CT)",
    "Procedimento cirúrgico",
    "Medicamento de alto custo",
    "Fisioterapia / Reabilitação",
    "Internação hospitalar",
    "Home care",
    "Outro procedimento",
  ],
};

const ALL_PROCEDURES = [
  ...new Set(Object.values(PROCEDURES_BY_CATEGORY).flat()),
];

const DENIAL_REASONS = [
  "Procedimento não consta no Rol da ANS",
  "Rol da ANS é taxativo (posição contestada judicialmente)",
  "Carência não cumprida",
  "Número de sessões/consultas excedido",
  "Profissional / clínica não credenciada",
  "Plano não cobre saúde mental",
  "Ausência de autorização prévia",
  "Alegação de exclusão contratual",
  "Plano alega uso off-label / experimental",
  "Medicamento não consta na lista do plano",
  "Alegação de doença preexistente não declarada",
  "Prazo de internação excedido",
  "Plano alega procedimento eletivo (não urgente)",
  "Negativa de home care / internação domiciliar",
  "Sem justificativa clara",
  "Plano silente (não respondeu no prazo)",
  "Outro",
];

const DOCS_GUIDE_GENERAL = [
  "Laudo / relatório médico com diagnóstico e CID",
  "Prescrição / receita do procedimento negado",
  "Carta, e-mail ou notificação de negativa do plano",
  "Bula / ficha técnica do medicamento (se for o caso)",
  "Contrato ou carteirinha do plano de saúde",
  "Comprovante de protocolo de solicitação ao plano",
  "Relatório de evolução clínica / anamnese",
  "Exames que embasam a necessidade do procedimento",
  "Registro de reclamação na ANS (se houver)",
  "Comprovante de pagamento de mensalidades",
  "Notas fiscais de gastos com tratamento particular (se houver)",
  "Nota Técnica NAT-JUS favorável ao procedimento (consultar em natjus.cnj.jus.br)",
  "Artigos científicos / diretrizes clínicas sobre o tratamento (para procedimentos off-label)",
  "Protocolo Clínico e Diretrizes Terapêuticas — PCDT (Ministério da Saúde)",
];

const EMPTY_FORM = {
    patientName: "",
    patientAge: "",
    isMinor: false,
    guardianName: "",
    city: "",
    state: "",
    conditionCategory: "",
    diagnosisDescription: "",
    diagnosisCID: "",
    diagnosisDate: "",
    diagnosisSpecialist: "",
    planName: "",
    planType: "",
    planSince: "",
    contractNumber: "",
    clientHistory: "",
    deniedProcedures: [],
    customProcedure: "",
    deniedReasons: [],
    denialDate: "",
    urgencyReason: "",
    priorRequest: false,
    ombudsmanContact: false,
    ansComplaint: false,
    hadPrivateTreatment: false,
    patientWorsened: false,
    natjusNote: "",
    natjusAvailable: false,
    otherDetails: "",
  };

export default function JurisSaude() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(EMPTY_FORM);
  const [documents, setDocuments] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState(null);
  const [saveStatus, setSaveStatus] = useState("idle"); // idle | saving | saved | error
  const [restored, setRestored] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const saveTimer = useRef(null);

  // ── Restore on mount ──────────────────────────────────
  useEffect(() => {
    try {
      const savedForm = localStorage.getItem("juris:form");
      const savedStep = localStorage.getItem("juris:step");
      const savedDocs = localStorage.getItem("juris:docs");
      const savedAnalysis = localStorage.getItem("juris:analysis");
      let hasData = false;
      if (savedForm) { setForm({ ...EMPTY_FORM, ...JSON.parse(savedForm) }); hasData = true; }
      if (savedStep) setStep(Number(savedStep));
      if (savedDocs) setDocuments(JSON.parse(savedDocs));
      if (savedAnalysis) setAnalysis(JSON.parse(savedAnalysis));
      if (hasData) setRestored(true);
    } catch (_) {}
  }, []);

  // ── Auto-save whenever form/step/docs change ──────────
  const scheduleSave = useCallback((nextForm, nextStep, nextDocs, nextAnalysis) => {
    clearTimeout(saveTimer.current);
    setSaveStatus("saving");
    saveTimer.current = setTimeout(() => {
      try {
        localStorage.setItem("juris:form", JSON.stringify(nextForm));
        localStorage.setItem("juris:step", String(nextStep));
        localStorage.setItem("juris:docs", JSON.stringify(
          (nextDocs || []).map((d) => ({ name: d.name, type: d.type, size: d.size, label: d.label, content: d.content, icon: d.icon }))
        ));
        if (nextAnalysis) localStorage.setItem("juris:analysis", JSON.stringify(nextAnalysis));
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2200);
      } catch (_) {
        setSaveStatus("error");
      }
    }, 900);
  }, []);

  const update = (f, v) => {
    const next = { ...form, [f]: v };
    setForm(next);
    scheduleSave(next, step, documents, analysis);
  };

  const toggleArr = (f, v) => {
    const next = { ...form, [f]: form[f].includes(v) ? form[f].filter((x) => x !== v) : [...form[f], v] };
    setForm(next);
    scheduleSave(next, step, documents, analysis);
  };

  const goStep = (s) => {
    setStep(s);
    scheduleSave(form, s, documents, analysis);
  };

  const clearAll = async () => {
    setShowClearConfirm(false);
    setForm(EMPTY_FORM);
    setDocuments([]);
    setAnalysis(null);
    setStep(1);
    setRestored(false);
    try {
      ["juris:form","juris:step","juris:docs","juris:analysis"].forEach(k => localStorage.removeItem(k));
    } catch (_) {}
  };

  const currentProcedures =
    PROCEDURES_BY_CATEGORY[form.conditionCategory] || ALL_PROCEDURES.slice(0, 20);


  const buildPrompt = () => {
    const docList = documents.map((d) =>
      `- ${d.label || d.name} (${d.type === "text/manual" ? "descrito manualmente" : d.type})${d.content ? ": " + d.content : ""}`
    ).join("\n");
    const catLabel = CONDITION_CATEGORIES.find((c) => c.value === form.conditionCategory)?.label || form.conditionCategory;

    return `Você é um advogado especialista em direito do consumidor, direito à saúde e planos de saúde no Brasil, com amplo conhecimento do JusBrasil, STJ, STF, TJSPs, TJRJs e normativas da ANS.

Você conhece TODAS as leis aplicáveis a negativas de planos de saúde para QUALQUER doença ou condição, incluindo mas não se limitando a:
- Lei 9.656/98 (Lei dos Planos de Saúde)
- Lei 9.961/00 (cria a ANS)
- Lei 12.764/12 e Lei 13.977/20 (TEA / Autismo)
- Lei 9.787/99, Lei 12.401/11 (medicamentos)
- Lei 8.078/90 (CDC — Código de Defesa do Consumidor)
- CF/88 arts. 6º, 196, 197, 199 (direito à saúde)
- Lei 13.146/15 (Estatuto da Pessoa com Deficiência)
- Lei 7.853/89 (proteção da pessoa com deficiência)
- Lei 10.741/03 (Estatuto do Idoso)
- Lei 8.069/90 (ECA — quando criança/adolescente)
- Resoluções Normativas ANS (RN 465/2021, RN 539/2022, RN 592/2023 e demais)
- Súmulas STJ 102, 469, 597, 608, 774
- Teses do STJ em recursos repetitivos sobre planos de saúde
- Legislação específica por doença (oncologia, doenças raras, etc.)
- Portarias do Ministério da Saúde (CONITEC, RENAME, PCDT)
- NAT-JUS (Núcleo de Apoio Técnico do Judiciário — CNJ): banco de notas técnicas científicas usadas pelos juízes para decidir casos de saúde. Consulte e cite notas NAT-JUS favoráveis ao procedimento/medicamento deste caso, indicando o número da nota e a conclusão. O NAT-JUS é acessado em natjus.cnj.jus.br e é MUITO valorizado pelos juízes. Quando o NAT-JUS possui nota favorável ao tratamento negado, isso eleva significativamente as chances de êxito, inclusive de tutela de urgência.

DADOS DO CASO:
- Paciente: ${form.patientName || "Não informado"}, ${form.patientAge} anos ${form.isMinor ? "(MENOR DE IDADE — representado por " + (form.guardianName || "responsável") + ")" : ""}
- ${form.isMinor ? "Responsável: " + (form.guardianName || "Não informado") : ""}
- Localidade: ${form.city || "Não informada"}/${form.state || ""}

DIAGNÓSTICO / CONDIÇÃO:
- Categoria: ${catLabel}
- Diagnóstico: ${form.diagnosisDescription || "Não informado"}
- CID: ${form.diagnosisCID || "Não informado"}
- Data do diagnóstico: ${form.diagnosisDate || "Não informada"}
- Especialista responsável: ${form.diagnosisSpecialist || "Não informado"}

PLANO DE SAÚDE:
- Operadora: ${form.planName || "Não informada"}
- Tipo de plano: ${form.planType || "Não informado"}
- Contrato desde: ${form.planSince || "Não informado"}
- Nº do contrato/carteirinha: ${form.contractNumber || "Não informado"}

HISTÓRICO DO CLIENTE:
${form.clientHistory || "Não fornecido"}

PROCEDIMENTOS / TRATAMENTOS NEGADOS:
${[...form.deniedProcedures, form.customProcedure].filter(Boolean).join(", ") || "Não especificado"}

MOTIVOS DA NEGATIVA ALEGADOS PELO PLANO:
${form.deniedReasons.join(", ") || "Não especificado"}

DATA DA NEGATIVA: ${form.denialDate || "Não informada"}
RAZÃO DE URGÊNCIA INFORMADA: ${form.urgencyReason || "Nenhuma"}

SITUAÇÃO CLÍNICA:
- Houve piora clínica após a negativa: ${form.patientWorsened ? "SIM" : "Não informado"}
- Paciente custeou tratamento particular: ${form.hadPrivateTreatment ? "SIM" : "Não"}

PROVIDÊNCIAS JÁ TOMADAS:
- Solicitação formal/escrita ao plano: ${form.priorRequest ? "Sim" : "Não"}
- Contato com ouvidoria: ${form.ombudsmanContact ? "Sim" : "Não"}
- Reclamação na ANS: ${form.ansComplaint ? "Sim" : "Não"}
- Nota Técnica NAT-JUS disponível: ${form.natjusAvailable ? "SIM — " + (form.natjusNote || "referência não especificada") : "Não verificado / não disponível"}

INFORMAÇÕES ADICIONAIS:
${form.otherDetails || "Nenhuma"}

DOCUMENTOS DISPONÍVEIS:
${docList || "Nenhum documento anexado"}

---

Com base nessas informações, produza uma análise jurídica COMPLETA em JSON. Responda APENAS com JSON válido, sem markdown, sem backticks, sem texto fora do JSON:

{
  "viabilidade": {
    "score": número de 0 a 100,
    "classificacao": "ALTA / MÉDIA / BAIXA",
    "resumo": "parágrafo detalhado explicando a viabilidade jurídica deste caso específico"
  },
  "tipoPeticao": {
    "nome": "nome exato e completo da petição mais adequada",
    "rito": "Juizado Especial Cível / Ação Ordinária / Tutela de Urgência Antecedente / Ação Civil Pública / etc.",
    "tribunal": "competência recomendada (JEC, Vara Cível, Vara da Saúde, etc.)",
    "justificativa": "por que essa petição é a mais adequada para este caso",
    "urgencia": true ou false,
    "motivoUrgencia": "se urgente, por que e qual tipo de tutela de urgência (antecipada ou cautelar)"
  },
  "fundamentoLegal": [
    {
      "diploma": "nome completo da lei/norma/resolução",
      "artigo": "artigo/parágrafo/inciso específico",
      "descricao": "como se aplica diretamente a este caso",
      "peso": "ESSENCIAL / COMPLEMENTAR / REFORÇO"
    }
  ],
  "jurisprudencia": [
    {
      "tribunal": "STJ / STF / TJ-SP / TJ-RJ / etc.",
      "referencia": "Súmula nº X / REsp nº X / AC nº X / Tema Repetitivo nº X",
      "ementa": "resumo do entendimento jurisprudencial aplicável",
      "aplicacao": "como se aplica diretamente a este caso"
    }
  ],
  "pedidos": [
    {
      "tipo": "LIMINAR / MÉRITO",
      "descricao": "descrição detalhada e específica do pedido, com o procedimento/tratamento exato",
      "fundamentacao": "base legal e jurisprudencial resumida"
    }
  ],
  "valorCausa": {
    "minimo": número em reais (sem formatação),
    "maximo": número em reais (sem formatação),
    "recomendado": número em reais (sem formatação),
    "justificativa": "explicação baseada em casos similares do JusBrasil, padrão dos tribunais locais e natureza da lesão",
    "danoMoral": número em reais (sem formatação),
    "danoMaterial": número em reais (sem formatação),
    "observacaoJEC": "se o valor cabe no JEC (até 40 salários mínimos) ou deve ir à vara cível"
  },
  "documentosNecessarios": [
    {
      "documento": "nome específico do documento",
      "status": "PRESENTE / AUSENTE / RECOMENDADO",
      "importancia": "OBRIGATÓRIO / IMPORTANTE / COMPLEMENTAR",
      "observacao": "dica sobre como obter ou o que deve constar no documento"
    }
  ],
  "estrategia": {
    "resumo": "estratégia geral recomendada para este caso",
    "pontosFavoraveis": ["lista detalhada de pontos favoráveis ao caso"],
    "pontosAtencao": ["lista de pontos de atenção, riscos ou documentos faltantes"],
    "prazoEstimado": "estimativa realista de duração do processo nesta localidade/rito",
    "chancesLiminar": "ALTA / MÉDIA / BAIXA — justificativa detalhada",
    "alternativasExtrajudiciais": ["alternativas antes ou em paralelo à ação judicial"]
  },
  "estruturaPeticao": {
    "qualificacaoPartes": "texto sugerido para a qualificação das partes (autor vs. réu)",
    "dosFatos": "narrativa jurídica completa dos fatos, em linguagem forense, personalizada para este caso",
    "doDireito": "argumentação jurídica principal, citando leis e jurisprudência aplicáveis a este caso específico",
    "dosPedidos": "texto completo dos pedidos, incluindo liminar e mérito, específicos para este caso"
  },
  "alertas": ["lista de alertas importantes, prazos, riscos e observações críticas"],
  "proximosPassos": ["lista ordenada de próximos passos recomendados ao advogado e ao cliente"],
  "natjus": {
    "relevancia": "ALTA / MÉDIA / BAIXA / NÃO IDENTIFICADA",
    "explicacao": "explicação sobre como o NAT-JUS se aplica a este caso e por que é ou não relevante",
    "notasIdentificadas": [
      {
        "referencia": "número ou identificação da nota técnica NAT-JUS (ex: NAT-JUS nº 1234/2023 — CNJ)",
        "conclusao": "conclusão favorável ou desfavorável ao tratamento/procedimento conforme a nota",
        "impacto": "como essa nota impacta as chances de êxito neste caso"
      }
    ],
    "comoConsultar": "instruções práticas para o advogado consultar o NAT-JUS para este caso específico (palavras-chave, CID, procedimento)",
    "impactoNaLiminar": "como a existência (ou ausência) de nota NAT-JUS favorável afeta as chances de tutela de urgência"
  }
}`;
  };

  const [loadingStage, setLoadingStage] = useState("");

  // ── File upload handler (site version — funciona em navegador) ──
  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const newDocs = await Promise.all(
      files.map(async (file) => {
        const base64 = await new Promise((res) => {
          const r = new FileReader();
          r.onload = () => res(r.result.split(",")[1]);
          r.readAsDataURL(file);
        });
        return {
          name: file.name,
          type: file.type,
          size: (file.size / 1024).toFixed(1) + " KB",
          base64,
          label: file.name.replace(/\.[^.]+$/, ""),
          content: "",
          icon: file.type === "application/pdf" ? "📄" : "🖼️",
        };
      })
    );
    setDocuments((p) => {
      const next = [...p, ...newDocs];
      scheduleSave(form, step, next, analysis);
      return next;
    });
    e.target.value = "";
  };

  const runAnalysis = async () => {
    setLoading(true);
    setError(null);
    setLoadingStage("");

    try {
      const base64Docs = documents.filter((d) => d.base64);
      let docReadings = "";

      // ── ETAPA 1: leitura dos documentos via backend ───────────────
      if (base64Docs.length > 0) {
        setLoadingStage("📄 Lendo e extraindo informações dos documentos...");
        const readRes = await fetch("/api/read-docs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            documents: base64Docs.slice(0, 5).map((d) => ({
              label: d.label || d.name,
              name: d.name,
              type: d.type,
              base64: d.base64,
            })),
          }),
        });
        const readData = await readRes.json();
        if (readData.error) throw new Error("Erro na leitura: " + readData.error);
        docReadings = readData.readings || "";
      }

      // ── ETAPA 2: análise jurídica via backend ─────────────────────
      setLoadingStage("⚖️ Realizando análise jurídica completa do caso...");
      const promptWithDocs = buildPrompt() + (docReadings
        ? `\n\n---\nCONTEÚDO EXTRAÍDO DOS DOCUMENTOS ANEXADOS (leitura direta pela IA):\n${docReadings}\n---`
        : "");

      const legalRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptWithDocs }),
      });
      const parsed = await legalRes.json();
      if (parsed.error) throw new Error(parsed.error);

      setLoadingStage("✅ Finalizando relatório...");
      if (docReadings) parsed._docReadings = docReadings;

      setAnalysis(parsed);
      scheduleSave(form, 6, documents, parsed);
      goStep(6);
    } catch (err) {
      setError("Erro na análise: " + err.message);
    } finally {
      setLoading(false);
      setLoadingStage("");
    }
  };

  const fmt = (v) => v ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v) : "—";
  const scoreColor = (s) => s >= 70 ? "#22c55e" : s >= 40 ? "#f59e0b" : "#ef4444";
  const pesoColor = (p) => p === "ESSENCIAL" ? "#c9a84c" : p === "COMPLEMENTAR" ? "#60a5fa" : "#94a3b8";
  const impColor = (i) => i === "OBRIGATÓRIO" ? "#f87171" : i === "IMPORTANTE" ? "#fb923c" : "#60a5fa";
  const statusIcon = (s) => s === "PRESENTE" ? "✅" : s === "AUSENTE" ? "❌" : "💡";

  const catLabel = CONDITION_CATEGORIES.find((c) => c.value === form.conditionCategory)?.label || "";

  return (
    <div style={S.root}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />

      {/* Restore banner */}
      {restored && (
        <div style={S.restoreBanner}>
          <span>🔄 Dados do caso anterior restaurados automaticamente.</span>
          <button style={S.restoreDismiss} onClick={() => setRestored(false)}>✕</button>
        </div>
      )}

      {/* Clear confirmation modal */}
      {showClearConfirm && (
        <div style={S.modalOverlay}>
          <div style={S.modalBox}>
            <div style={S.modalTitle}>🗑 Limpar todos os dados?</div>
            <p style={S.modalDesc}>Esta ação apaga o caso atual e todos os dados salvos. Não pode ser desfeita.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
              <button style={S.btnSec} onClick={() => setShowClearConfirm(false)}>Cancelar</button>
              <button style={{ ...S.btnPri, background: "#ef4444" }} onClick={clearAll}>Sim, limpar tudo</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header style={S.header}>
        <div style={S.hInner}>
          <div style={S.logo}>
            <div style={S.logoMark}>⚖</div>
            <div>
              <div style={S.logoName}>JurisSaúde</div>
              <div style={S.logoSub}>Análise Jurídica · Negativas de Planos de Saúde</div>
            </div>
          </div>
          <div style={S.aiTag}>IA Jurídica · Claude</div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: 5,
              color: saveStatus === "saved" ? "#22c55e" : saveStatus === "saving" ? "#f59e0b" : saveStatus === "error" ? "#f87171" : "#1e3a5f" }}>
              {saveStatus === "saving" && <><Spin /><span>Salvando...</span></>}
              {saveStatus === "saved" && <span>✓ Salvo</span>}
              {saveStatus === "error" && <span>⚠ Erro ao salvar</span>}
            </div>
            <button style={S.clearBtn} title="Limpar todos os dados" onClick={() => setShowClearConfirm(true)}>🗑 Novo caso</button>
          </div>
        </div>
      </header>

      {/* Steps */}
      <div style={S.stepsBar}>
        {STEPS.map((s, i) => (
          <div key={s.id} style={S.stepWrap}>
            <div
              style={{ ...S.stepBtn, ...(step === s.id ? S.stepBtnActive : step > s.id ? S.stepBtnDone : {}) }}
              onClick={() => step > s.id && goStep(s.id)}
            >
              <div style={{ ...S.stepDot, ...(step === s.id ? S.stepDotActive : step > s.id ? S.stepDotDone : {}) }}>
                {step > s.id ? "✓" : s.icon}
              </div>
              <span style={S.stepLabel}>{s.label}</span>
            </div>
            {i < STEPS.length - 1 && <div style={{ ...S.stepLine, background: step > s.id ? "#c9a84c" : "#1e3a5f" }} />}
          </div>
        ))}
      </div>

      <main style={S.main}>

        {/* ── STEP 1: Paciente & Plano ── */}
        {step === 1 && (
          <Card title="👤 Dados do Paciente e Plano de Saúde" desc="Preencha as informações básicas do paciente e da operadora do plano.">
            <Grid2>
              <Field label="Nome do Paciente" value={form.patientName} onChange={(v) => update("patientName", v)} placeholder="Nome completo" />
              <Field label="Idade" value={form.patientAge} onChange={(v) => update("patientAge", v)} placeholder="Ex: 34 anos" />
            </Grid2>
            <div style={{ marginBottom: 16 }}>
              <Check label="Paciente é menor de idade (criança ou adolescente)" checked={form.isMinor} onChange={() => update("isMinor", !form.isMinor)} />
            </div>
            {form.isMinor && (
              <Field label="Nome do Responsável Legal" value={form.guardianName} onChange={(v) => update("guardianName", v)} placeholder="Pai, mãe ou responsável legal" />
            )}
            <Grid2>
              <Field label="Cidade" value={form.city} onChange={(v) => update("city", v)} placeholder="Ex: São Paulo" />
              <Field label="Estado (UF)" value={form.state} onChange={(v) => update("state", v)} placeholder="Ex: SP" />
            </Grid2>
            <Divider label="Plano de Saúde" />
            <Grid2>
              <Field label="Nome da Operadora" value={form.planName} onChange={(v) => update("planName", v)} placeholder="Ex: Unimed, Hapvida, Bradesco Saúde..." />
              <div>
                <label style={S.lbl}>Tipo de Plano</label>
                <select style={S.sel} value={form.planType} onChange={(e) => update("planType", e.target.value)}>
                  <option value="">Selecionar...</option>
                  <option value="Individual/Familiar">Individual / Familiar</option>
                  <option value="Coletivo Empresarial">Coletivo Empresarial</option>
                  <option value="Coletivo por Adesão">Coletivo por Adesão</option>
                  <option value="Não sabe">Não sabe</option>
                </select>
              </div>
              <Field label="Data de início do contrato" value={form.planSince} onChange={(v) => update("planSince", v)} placeholder="MM/AAAA" />
              <Field label="Nº do Contrato / Carteirinha" value={form.contractNumber} onChange={(v) => update("contractNumber", v)} placeholder="Número do contrato" />
            </Grid2>
            <NavRow onNext={() => goStep(2)} />
          </Card>
        )}

        {/* ── STEP 2: Diagnóstico ── */}
        {step === 2 && (
          <Card title="🏥 Diagnóstico e Condição de Saúde" desc="Informe a doença ou condição do paciente. Isso define quais leis e jurisprudências se aplicam.">
            <div style={S.fg}>
              <label style={S.lbl}>Categoria da Condição / Especialidade</label>
              <select style={S.sel} value={form.conditionCategory} onChange={(e) => update("conditionCategory", e.target.value)}>
                <option value="">Selecione a categoria...</option>
                {CONDITION_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <Grid2>
              <Field label="Diagnóstico (descrição)" value={form.diagnosisDescription} onChange={(v) => update("diagnosisDescription", v)} placeholder="Ex: Autismo nível 2, Câncer de mama HER2+, Artrite reumatoide..." />
              <Field label="CID (se souber)" value={form.diagnosisCID} onChange={(v) => update("diagnosisCID", v)} placeholder="Ex: F84, C50, M05..." />
              <Field label="Data do Diagnóstico" value={form.diagnosisDate} onChange={(v) => update("diagnosisDate", v)} placeholder="MM/AAAA" />
              <Field label="Especialista Responsável" value={form.diagnosisSpecialist} onChange={(v) => update("diagnosisSpecialist", v)} placeholder="Ex: Dra. Ana Costa — Oncologista" />
            </Grid2>
            {form.conditionCategory && (
              <div style={S.catInfo}>
                <div style={S.catInfoIcon}>💡</div>
                <div style={S.catInfoText}>
                  Categoria selecionada: <strong style={{ color: "#c9a84c" }}>{catLabel}</strong>. A análise irá aplicar as leis específicas desta especialidade, além das normativas gerais da ANS e do CDC.
                </div>
              </div>
            )}
            <NavRow onBack={() => goStep(1)} onNext={() => goStep(3)} />
          </Card>
        )}

        {/* ── STEP 3: Histórico ── */}
        {step === 3 && (
          <Card title="📋 Histórico do Caso" desc="Descreva a situação com o máximo de detalhes possível. Isso é fundamental para a qualidade da análise jurídica.">
            <div style={S.fg}>
              <label style={S.lbl}>Narrativa Completa do Caso</label>
              <textarea style={{ ...S.ta, minHeight: 240 }} value={form.clientHistory} onChange={(e) => update("clientHistory", e.target.value)}
                placeholder={`Descreva detalhadamente:\n• Quando e como foi diagnosticado\n• Qual tratamento foi prescrito e por qual especialista\n• Há quanto tempo é beneficiário do plano\n• O que o plano negou e como foi comunicado\n• Como a negativa impactou a saúde e a vida do paciente\n• Se houve piora clínica após a negativa\n• Qualquer tentativa anterior de resolução\n• Qualquer informação relevante para o caso`}
              />
            </div>
            <Grid2>
              <div>
                <Check label="Houve piora clínica comprovada após a negativa" checked={form.patientWorsened} onChange={() => update("patientWorsened", !form.patientWorsened)} />
                <Check label="Paciente pagou tratamento do próprio bolso por causa da negativa" checked={form.hadPrivateTreatment} onChange={() => update("hadPrivateTreatment", !form.hadPrivateTreatment)} />
              </div>
            </Grid2>
            <div style={S.fg}>
              <label style={S.lbl}>Informações Adicionais Relevantes</label>
              <textarea style={{ ...S.ta, minHeight: 100 }} value={form.otherDetails} onChange={(e) => update("otherDetails", e.target.value)}
                placeholder="Gravidade da condição, urgência do tratamento, situação socioeconômica, comorbidades, outras tentativas..." />
            </div>
            <NavRow onBack={() => goStep(2)} onNext={() => goStep(4)} />
          </Card>
        )}

        {/* ── STEP 4: Negativas ── */}
        {step === 4 && (
          <Card title="🚫 Negativas do Plano" desc="Selecione os procedimentos negados e os motivos alegados pela operadora.">
            <Divider label={`Procedimentos / Tratamentos Negados ${catLabel ? "— " + catLabel : ""}`} />
            <div style={S.checkGrid}>
              {currentProcedures.map((p) => (
                <Check key={p} label={p} checked={form.deniedProcedures.includes(p)} onChange={() => toggleArr("deniedProcedures", p)} />
              ))}
            </div>
            <div style={S.fg}>
              <label style={S.lbl}>Outro procedimento negado (descreva)</label>
              <input style={S.inp} value={form.customProcedure} onChange={(e) => update("customProcedure", e.target.value)} placeholder="Descreva o procedimento ou medicamento específico..." />
            </div>
            <Divider label="Motivos Alegados pelo Plano" />
            <div style={S.checkGrid}>
              {DENIAL_REASONS.map((r) => (
                <Check key={r} label={r} checked={form.deniedReasons.includes(r)} onChange={() => toggleArr("deniedReasons", r)} />
              ))}
            </div>
            <Grid2>
              <Field label="Data da Negativa" value={form.denialDate} onChange={(v) => update("denialDate", v)} placeholder="DD/MM/AAAA" />
              <Field label="Razão de Urgência (se houver)" value={form.urgencyReason} onChange={(v) => update("urgencyReason", v)} placeholder="Ex: risco de vida, progressão da doença, início do ciclo de quimio..." />
            </Grid2>
            <Divider label="Providências Já Tomadas" />
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Check label="Já fez solicitação formal/escrita ao plano" checked={form.priorRequest} onChange={() => update("priorRequest", !form.priorRequest)} />
              <Check label="Já entrou em contato com a Ouvidoria do plano" checked={form.ombudsmanContact} onChange={() => update("ombudsmanContact", !form.ombudsmanContact)} />
              <Check label="Já registrou reclamação na ANS" checked={form.ansComplaint} onChange={() => update("ansComplaint", !form.ansComplaint)} />
              <Check label="Já verificou se existe Nota Técnica NAT-JUS para este procedimento/medicamento" checked={form.natjusAvailable} onChange={() => update("natjusAvailable", !form.natjusAvailable)} />
            </div>
            {form.natjusAvailable && (
              <div style={{ marginTop: 12 }}>
                <Field label="Referência da Nota NAT-JUS (número, ano ou palavras-chave)" value={form.natjusNote} onChange={(v) => update("natjusNote", v)} placeholder="Ex: NAT-JUS nº 1234/2023, ou 'ABA autismo favorável'" />
                <div style={{ ...S.catInfo, marginTop: 8 }}>
                  <div style={S.catInfoIcon}>💡</div>
                  <div style={S.catInfoText}>Acesse <strong style={{ color: "#c9a84c" }}>natjus.cnj.jus.br</strong> para buscar notas técnicas pelo CID ou nome do procedimento. Notas favoráveis elevam significativamente as chances de liminar.</div>
                </div>
              </div>
            )}
            <NavRow onBack={() => goStep(3)} onNext={() => goStep(5)} />
          </Card>
        )}

        {/* ── STEP 5: Documentos ── */}
        {step === 5 && (
          <DocsStep
            documents={documents}
            setDocuments={setDocuments}
            scheduleSave={scheduleSave}
            form={form}
            step={step}
            analysis={analysis}
            onBack={() => goStep(4)}
            onAnalyze={runAnalysis}
            onFileUpload={handleFileUpload}
            loading={loading}
            loadingStage={loadingStage}
            error={error}
          />
        )}

        {/* ── STEP 6: Resultado ── */}
        {step === 6 && analysis && (
          <>
            {/* Viabilidade */}
            <Card>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16, flexWrap: "wrap" }}>
                <div>
                  <h2 style={S.cardTitle}>⚖️ Análise Jurídica do Caso</h2>
                  <p style={{ color: "#64748b", fontSize: 13, margin: 0 }}>
                    <strong style={{ color: "#c9a84c" }}>{form.patientName || "Paciente"}</strong>
                    {" vs. "}<strong style={{ color: "#c9a84c" }}>{form.planName || "Operadora"}</strong>
                    {" · "}{catLabel}
                  </p>
                </div>
                <ScoreCircle score={analysis.viabilidade?.score} label={analysis.viabilidade?.classificacao} />
              </div>
              <div style={S.infoBox}>{analysis.viabilidade?.resumo}</div>
            </Card>

            {/* Leitura dos Documentos */}
            {analysis._docReadings && (
              <Card title="🔍 Documentos Lidos e Analisados pela IA">
                <div style={{ background: "#0a1628", border: "1px solid #1e3a5f", borderLeft: "3px solid #22c55e", borderRadius: 8, padding: 16, fontSize: 13, color: "#c5d8ec", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
                  {analysis._docReadings}
                </div>
                <p style={{ fontSize: 11, color: "#64748b", marginTop: 8, lineHeight: 1.5 }}>
                  ✅ Estas informações foram extraídas diretamente dos documentos anexados e incorporadas à análise jurídica abaixo.
                </p>
              </Card>
            )}

            {/* Petição */}
            <Card title="📜 Petição Recomendada">
              <div style={S.peticaoBox}>
                <div style={{ fontFamily: "'Playfair Display'", fontSize: 20, color: "#c9a84c", fontWeight: 700, marginBottom: 4 }}>{analysis.tipoPeticao?.nome}</div>
                <div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Rito: {analysis.tipoPeticao?.rito}</div>
                <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>Competência: {analysis.tipoPeticao?.tribunal}</div>
                {analysis.tipoPeticao?.urgencia && (
                  <div style={S.urgBadge}>🔴 TUTELA DE URGÊNCIA: {analysis.tipoPeticao?.motivoUrgencia}</div>
                )}
              </div>
              <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7, marginTop: 12 }}>{analysis.tipoPeticao?.justificativa}</p>
            </Card>

            {/* Valor */}
            <Card title="💰 Valor da Causa">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 14, marginBottom: 12 }}>
                <div style={{ ...S.infoBox, textAlign: "center", padding: 20 }}>
                  <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Valor Recomendado</div>
                  <div style={{ fontFamily: "'Playfair Display'", fontSize: 24, color: "#c9a84c", fontWeight: 700 }}>{fmt(analysis.valorCausa?.recomendado)}</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                  {[
                    { l: "Dano Moral", v: analysis.valorCausa?.danoMoral },
                    { l: "Dano Material", v: analysis.valorCausa?.danoMaterial },
                    { l: "Faixa de Mercado", v: `${fmt(analysis.valorCausa?.minimo)} – ${fmt(analysis.valorCausa?.maximo)}` },
                  ].map((item) => (
                    <div key={item.l} style={{ ...S.infoBox, padding: 12, textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>{item.l}</div>
                      <div style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 600 }}>{typeof item.v === "number" ? fmt(item.v) : item.v}</div>
                    </div>
                  ))}
                </div>
              </div>
              <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.6, margin: 0 }}>{analysis.valorCausa?.justificativa}</p>
              {analysis.valorCausa?.observacaoJEC && (
                <div style={{ ...S.infoBox, marginTop: 10, borderLeft: "3px solid #f59e0b", padding: 12, fontSize: 12, color: "#fde68a" }}>
                  ⚠️ {analysis.valorCausa.observacaoJEC}
                </div>
              )}
            </Card>

            {/* Fundamentos */}
            <Card title="📚 Fundamentos Legais">
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {(analysis.fundamentoLegal || []).map((f, i) => (
                  <div key={i} style={S.legalItem}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                      <div>
                        <div style={{ fontFamily: "'Playfair Display'", fontSize: 14, color: "#e2e8f0", fontWeight: 700 }}>{f.diploma}</div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{f.artigo}</div>
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4, border: "1px solid", color: pesoColor(f.peso), borderColor: pesoColor(f.peso), background: pesoColor(f.peso) + "18", flexShrink: 0 }}>{f.peso}</span>
                    </div>
                    <p style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.6, margin: 0 }}>{f.descricao}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Jurisprudência */}
            {(analysis.jurisprudencia || []).length > 0 && (
              <Card title="🏛️ Jurisprudência Aplicável">
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {(analysis.jurisprudencia || []).map((j, i) => (
                    <div key={i} style={{ ...S.legalItem, borderLeft: "3px solid #1e3a5f" }}>
                      <div style={{ display: "flex", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 4, background: "#c9a84c22", color: "#c9a84c", letterSpacing: "0.06em" }}>{j.tribunal}</span>
                        <span style={{ fontSize: 11, color: "#64748b", fontStyle: "italic" }}>{j.referencia}</span>
                      </div>
                      <p style={{ fontSize: 12, color: "#c5d8ec", lineHeight: 1.6, marginBottom: 4 }}>{j.ementa}</p>
                      <p style={{ fontSize: 11, color: "#64748b", lineHeight: 1.5, margin: 0 }}>↳ {j.aplicacao}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Pedidos */}
            <Card title="📝 Pedidos Recomendados">
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {(analysis.pedidos || []).map((p, i) => (
                  <div key={i} style={S.legalItem}>
                    <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 4, display: "inline-block", marginBottom: 8, background: p.tipo === "LIMINAR" ? "#7f1d1d" : "#1e3a5f", color: p.tipo === "LIMINAR" ? "#fca5a5" : "#93c5fd" }}>{p.tipo}</span>
                    <div style={{ fontSize: 13, color: "#c5d8ec", marginBottom: 4, lineHeight: 1.6 }}>{p.descricao}</div>
                    <div style={{ fontSize: 11, color: "#64748b", lineHeight: 1.5 }}>{p.fundamentacao}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Documentos */}
            <Card title="📂 Situação dos Documentos">
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {(analysis.documentosNecessarios || []).map((d, i) => (
                  <div key={i} style={{ ...S.legalItem, display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{ fontSize: 18, flexShrink: 0, marginTop: 2 }}>{statusIcon(d.status)}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginBottom: 4 }}>
                        <span style={{ fontSize: 13, color: "#c5d8ec" }}>{d.documento}</span>
                        <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 4, background: impColor(d.importancia) + "22", color: impColor(d.importancia) }}>{d.importancia}</span>
                      </div>
                      {d.observacao && <div style={{ fontSize: 11, color: "#64748b", lineHeight: 1.5 }}>{d.observacao}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Estratégia */}
            <Card title="🎯 Estratégia Jurídica">
              <div style={S.infoBox}>{analysis.estrategia?.resumo}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
                <div style={{ ...S.infoBox, borderLeft: "3px solid #22c55e" }}>
                  <div style={{ fontSize: 12, color: "#22c55e", fontWeight: 600, marginBottom: 8 }}>✅ Pontos Favoráveis</div>
                  <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                    {(analysis.estrategia?.pontosFavoraveis || []).map((p, i) => <li key={i} style={{ fontSize: 12, color: "#86efac", marginBottom: 6, lineHeight: 1.5 }}>{p}</li>)}
                  </ul>
                </div>
                <div style={{ ...S.infoBox, borderLeft: "3px solid #f59e0b" }}>
                  <div style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600, marginBottom: 8 }}>⚠️ Pontos de Atenção</div>
                  <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                    {(analysis.estrategia?.pontosAtencao || []).map((p, i) => <li key={i} style={{ fontSize: 12, color: "#fde68a", marginBottom: 6, lineHeight: 1.5 }}>{p}</li>)}
                  </ul>
                </div>
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 14, flexWrap: "wrap" }}>
                <InfoPill label="Prazo estimado" value={analysis.estrategia?.prazoEstimado} />
                <InfoPill label="Chances de liminar" value={analysis.estrategia?.chancesLiminar} />
              </div>
              {(analysis.estrategia?.alternativasExtrajudiciais || []).length > 0 && (
                <div style={{ ...S.infoBox, marginTop: 14, borderLeft: "3px solid #60a5fa" }}>
                  <div style={{ fontSize: 12, color: "#60a5fa", fontWeight: 600, marginBottom: 8 }}>🤝 Alternativas Extrajudiciais</div>
                  <ul style={{ margin: 0, padding: "0 0 0 16px" }}>
                    {analysis.estrategia.alternativasExtrajudiciais.map((a, i) => <li key={i} style={{ fontSize: 12, color: "#94a3b8", marginBottom: 5, lineHeight: 1.5 }}>{a}</li>)}
                  </ul>
                </div>
              )}
            </Card>

            {/* Esboço da Petição */}
            {analysis.estruturaPeticao && (
              <Card title="📃 Esboço da Petição">
                <p style={{ fontSize: 12, color: "#64748b", marginBottom: 16, lineHeight: 1.5 }}>Clique em cada seção para expandir. Este esboço deve ser revisado e personalizado por um advogado habilitado.</p>
                {[
                  { k: "qualificacaoPartes", t: "I — QUALIFICAÇÃO DAS PARTES" },
                  { k: "dosFatos", t: "II — DOS FATOS" },
                  { k: "doDireito", t: "III — DO DIREITO" },
                  { k: "dosPedidos", t: "IV — DOS PEDIDOS" },
                ].map((sec) => (
                  <div key={sec.k} style={{ border: "1px solid #1e3a5f", borderRadius: 8, marginBottom: 8, overflow: "hidden" }}>
                    <button style={S.secHeader} onClick={() => setActiveSection(activeSection === sec.k ? null : sec.k)}>
                      <span>{sec.t}</span><span>{activeSection === sec.k ? "▲" : "▼"}</span>
                    </button>
                    {activeSection === sec.k && (
                      <div style={{ padding: 16, fontSize: 13, color: "#c5d8ec", lineHeight: 1.8, background: "#080f1a", whiteSpace: "pre-wrap" }}>
                        {analysis.estruturaPeticao[sec.k]}
                      </div>
                    )}
                  </div>
                ))}
              </Card>
            )}

            {/* NAT-JUS */}
            {analysis.natjus && (
              <Card title="🔬 NAT-JUS — Núcleo de Apoio Técnico do Judiciário">
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <div style={{ padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: 700, letterSpacing: "0.06em",
                    background: analysis.natjus.relevancia === "ALTA" ? "#14532d" : analysis.natjus.relevancia === "MÉDIA" ? "#78350f" : "#1e3a5f",
                    color: analysis.natjus.relevancia === "ALTA" ? "#86efac" : analysis.natjus.relevancia === "MÉDIA" ? "#fde68a" : "#93c5fd",
                  }}>
                    RELEVÂNCIA {analysis.natjus.relevancia}
                  </div>
                  <span style={{ fontSize: 12, color: "#64748b" }}>natjus.cnj.jus.br</span>
                </div>
                <div style={S.infoBox}>{analysis.natjus.explicacao}</div>

                {(analysis.natjus.notasIdentificadas || []).length > 0 && (
                  <div style={{ marginTop: 14 }}>
                    <div style={{ fontSize: 12, color: "#c9a84c", fontWeight: 600, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.06em" }}>Notas Técnicas Identificadas</div>
                    {analysis.natjus.notasIdentificadas.map((n, i) => (
                      <div key={i} style={{ ...S.legalItem, marginBottom: 8, borderLeft: "3px solid #22c55e" }}>
                        <div style={{ fontSize: 13, color: "#c9a84c", fontWeight: 600, marginBottom: 4 }}>{n.referencia}</div>
                        <div style={{ fontSize: 13, color: "#c5d8ec", marginBottom: 4, lineHeight: 1.6 }}>{n.conclusao}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>↳ {n.impacto}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
                  <div style={{ ...S.infoBox, borderLeft: "3px solid #60a5fa" }}>
                    <div style={{ fontSize: 11, color: "#60a5fa", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>🔍 Como Consultar</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.6 }}>{analysis.natjus.comoConsultar}</div>
                  </div>
                  <div style={{ ...S.infoBox, borderLeft: "3px solid #f59e0b" }}>
                    <div style={{ fontSize: 11, color: "#f59e0b", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>⚡ Impacto na Liminar</div>
                    <div style={{ fontSize: 12, color: "#94a3b8", lineHeight: 1.6 }}>{analysis.natjus.impactoNaLiminar}</div>
                  </div>
                </div>
              </Card>
            )}

            {/* Alertas */}
            <Card title="🚨 Alertas Importantes">
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 28 }}>
                {(analysis.alertas || []).map((a, i) => (
                  <div key={i} style={S.alertItem}>⚠️ {a}</div>
                ))}
              </div>
              <h3 style={{ fontFamily: "'Playfair Display'", fontSize: 17, color: "#e2e8f0", marginBottom: 14 }}>📋 Próximos Passos</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {(analysis.proximosPassos || []).map((p, i) => (
                  <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#c9a84c", color: "#0a1628", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, flexShrink: 0, marginTop: 2 }}>{i + 1}</div>
                    <div style={{ fontSize: 13, color: "#c5d8ec", lineHeight: 1.6 }}>{p}</div>
                  </div>
                ))}
              </div>
            </Card>

            <div style={{ ...S.navRow, marginBottom: 0 }}>
              <button style={S.btnSec} onClick={() => { goStep(5); setAnalysis(null); }}>← Refazer Análise</button>
              <button style={S.btnPri} onClick={() => window.print()}>🖨️ Imprimir Relatório</button>
            </div>
          </>
        )}
      </main>

      <footer style={S.footer}>
        ⚠️ Este sistema é uma ferramenta de apoio jurídico baseada em IA. Não substitui a consultoria de um advogado habilitado pela OAB. As análises são geradas com base em informações fornecidas e jurisprudência pública.
      </footer>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────

function Card({ children, title, desc }) {
  return (
    <div style={S.card}>
      {title && <h2 style={S.cardTitle}>{title}</h2>}
      {desc && <p style={S.cardDesc}>{desc}</p>}
      {children}
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label style={S.lbl}>{label}</label>
      <input style={S.inp} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}

function Grid2({ children }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 4 }}>{children}</div>;
}

function Divider({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "24px 0 14px" }}>
      <div style={{ flex: 1, height: 1, background: "#1e3a5f" }} />
      <span style={{ fontSize: 11, color: "#c9a84c", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, whiteSpace: "nowrap" }}>{label}</span>
      <div style={{ flex: 1, height: 1, background: "#1e3a5f" }} />
    </div>
  );
}

function Check({ label, checked, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10, cursor: "pointer", marginBottom: 8 }} onClick={onChange}>
      <div style={{ width: 18, height: 18, borderRadius: 4, border: "2px solid", borderColor: checked ? "#c9a84c" : "#1e3a5f", background: checked ? "#c9a84c" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2, transition: "all 0.15s" }}>
        {checked && <span style={{ color: "#080f1a", fontSize: 11, fontWeight: 900, lineHeight: 1 }}>✓</span>}
      </div>
      <span style={{ fontSize: 13, color: "#c5d8ec", lineHeight: 1.4 }}>{label}</span>
    </div>
  );
}

function NavRow({ onBack, onNext, custom }) {
  return (
    <div style={S.navRow}>
      {onBack ? <button style={S.btnSec} onClick={onBack}>← Voltar</button> : <div />}
      {custom || (onNext && <button style={S.btnPri} onClick={onNext}>Próximo →</button>)}
    </div>
  );
}

function InfoPill({ label, value }) {
  return (
    <div style={{ background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 8, padding: "10px 16px" }}>
      <div style={{ fontSize: 10, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 13, color: "#e2e8f0" }}>{value}</div>
    </div>
  );
}

function ScoreCircle({ score, label }) {
  const color = score >= 70 ? "#22c55e" : score >= 40 ? "#f59e0b" : "#ef4444";
  const circ = 2 * Math.PI * 42;
  return (
    <svg width="96" height="96" viewBox="0 0 100 100" style={{ flexShrink: 0 }}>
      <circle cx="50" cy="50" r="42" fill="none" stroke="#1e3a5f" strokeWidth="8" />
      <circle cx="50" cy="50" r="42" fill="none" stroke={color} strokeWidth="8"
        strokeDasharray={`${((score || 0) / 100) * circ} ${circ}`}
        strokeLinecap="round" transform="rotate(-90 50 50)" style={{ transition: "stroke-dasharray 0.8s ease" }} />
      <text x="50" y="46" textAnchor="middle" fill="white" fontSize="19" fontWeight="bold" fontFamily="Playfair Display">{score || 0}%</text>
      <text x="50" y="63" textAnchor="middle" fill={color} fontSize="9" fontFamily="DM Sans" fontWeight="600">{label}</text>
    </svg>
  );
}

function Spin() {
  return (
    <span style={{ display: "inline-block", width: 16, height: 16, borderRadius: "50%", border: "2px solid #c9a84c44", borderTop: "2px solid #c9a84c", animation: "spin 0.7s linear infinite" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </span>
  );
}

const DOC_TEMPLATES = [
  { icon: "🩺", label: "Laudo médico / Diagnóstico", placeholder: "Ex: Laudo da Dra. Ana Silva (neuropediatra), emitido em 10/01/2024, confirmando diagnóstico de TEA CID F84.0, prescrevendo ABA 20h/semana e fonoaudiologia 2x/semana." },
  { icon: "🚫", label: "Carta / e-mail de negativa do plano", placeholder: "Ex: Carta da Unimed datada de 15/02/2024 negando cobertura de ABA alegando que o procedimento não consta no rol ANS. Protocolo nº 12345." },
  { icon: "💊", label: "Prescrição / receita médica", placeholder: "Ex: Receita do Dr. Carlos (psiquiatra infantil) prescrevendo Risperidona 1mg, sem disponibilidade na rede credenciada do plano." },
  { icon: "📋", label: "Relatório de evolução clínica", placeholder: "Ex: Relatório da terapeuta ABA Dra. Paula mostrando regressão comportamental após 2 meses sem tratamento. Criança voltou a apresentar comportamentos autolesivos." },
  { icon: "📄", label: "Contrato / carteirinha do plano", placeholder: "Ex: Plano Unimed Flex Plus, contrato desde março de 2019, número 98765-4, cobre tratamentos de saúde mental conforme cláusula 8." },
  { icon: "🏛️", label: "Protocolo de solicitação ao plano", placeholder: "Ex: Protocolo nº 55432 aberto em 05/02/2024 solicitando autorização para ABA. Prazo de 30 dias não foi cumprido pelo plano." },
  { icon: "🔬", label: "Exame / resultado laboratorial", placeholder: "Ex: Ressonância magnética do crânio realizada em jan/2024 no Hospital das Clínicas, indicando alterações compatíveis com o diagnóstico." },
  { icon: "💰", label: "Nota fiscal / comprovante de gasto", placeholder: "Ex: NF da clínica Terapia Total no valor de R$ 3.200,00 referente a 16 sessões de ABA pagas pelo paciente entre jan e fev/2024 após negativa do plano." },
  { icon: "📑", label: "Outro documento", placeholder: "Descreva o conteúdo do documento: data, quem emitiu, o que diz, valores, datas relevantes..." },
  { icon: "🔗", label: "Colar Base64 (PDF ou imagem via extensão Chrome)", placeholder: "Cole aqui o código Base64 do arquivo gerado pela extensão 'PDF to Base64 Converter' ou 'Base64Coder' do Chrome. Começa com 'data:application/pdf;base64,...' ou 'data:image/...'", isBase64: true },
];

function DocsStep({ documents, setDocuments, scheduleSave, form, step, analysis, onBack, onAnalyze, onFileUpload, loading, loadingStage, error }) {
  const [addingIdx, setAddingIdx] = useState(null);
  const [draftContent, setDraftContent] = useState("");

  const addDoc = (template) => {
    const isBase64Input = template.isBase64 && draftContent.trim().startsWith("data:");
    let mediaType = "text/manual";
    let base64Data = null;
    let content = draftContent.trim();

    if (isBase64Input) {
      // Parse the data URI: data:<type>;base64,<data>
      const match = draftContent.trim().match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        mediaType = match[1];
        base64Data = match[2];
        content = `[Arquivo ${mediaType} anexado via Base64 — ${Math.round(base64Data.length * 0.75 / 1024)} KB]`;
      }
    }

    const newDoc = {
      name: template.label,
      type: mediaType,
      size: base64Data ? Math.round(base64Data.length * 0.75 / 1024) + " KB" : "—",
      base64: base64Data,
      label: template.label,
      content,
      icon: template.icon,
    };
    setDocuments((p) => {
      const next = [...p, newDoc];
      scheduleSave(form, step, next, analysis);
      return next;
    });
    setDraftContent("");
    setAddingIdx(null);
  };

  const removeDoc = (i) => {
    setDocuments((p) => {
      const next = p.filter((_, j) => j !== i);
      scheduleSave(form, step, next, analysis);
      return next;
    });
  };

  const updateContent = (i, val) => {
    setDocuments((p) => {
      const next = p.map((d, j) => j === i ? { ...d, content: val } : d);
      scheduleSave(form, step, next, analysis);
      return next;
    });
  };

  return (
    <div style={S.card}>
      <h2 style={S.cardTitle}>📎 Documentos e Provas</h2>
      <p style={S.cardDesc}>
        Descreva os documentos que você possui — laudo, negativa, receita, exames. Quanto mais detalhes, mais precisa a análise. Você pode adicionar quantos quiser.
      </p>

      {/* Loading stage banner */}
      {loading && loadingStage && (
        <div style={{ background: "#0d2d1a", border: "1px solid #166534", borderRadius: 8, padding: "12px 16px", marginBottom: 16, fontSize: 12, color: "#86efac", display: "flex", alignItems: "center", gap: 10 }}>
          <Spin /> {loadingStage}
        </div>
      )}

      {/* Status dos documentos para a IA */}
      {documents.length > 0 && !loading && (() => {
        const b64 = documents.filter(d => d.base64).length;
        const manual = documents.filter(d => !d.base64).length;
        return (
          <div style={{ background: "#0a1628", border: "1px solid #1e3a5f", borderLeft: "3px solid #22c55e", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: "#86efac", lineHeight: 1.6 }}>
            {b64 > 0 && <span>📄 <strong>{b64}</strong> arquivo(s) com base64 — serão lidos integralmente pela IA{" · "}</span>}
            {manual > 0 && <span>📝 <strong>{manual}</strong> documento(s) descritos manualmente — incluídos na análise</span>}
          </div>
        );
      })()}

      {/* Documentos já adicionados */}
      {documents.length > 0 && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
            {documents.length} documento{documents.length > 1 ? "s" : ""} adicionado{documents.length > 1 ? "s" : ""}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {documents.map((d, i) => (
              <div key={i} style={S.docCard}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{d.icon || "📄"}</span>
                    <span style={{ fontSize: 13, color: "#c9a84c", fontWeight: 600 }}>{d.label || d.name}</span>
                    {d.base64 && (
                      <span style={{ fontSize: 10, background: "#14532d", color: "#86efac", padding: "2px 7px", borderRadius: 4, fontWeight: 600 }}>
                        IA lê o arquivo · {d.size}
                      </span>
                    )}
                  </div>
                  <button style={S.docDel} onClick={() => removeDoc(i)}>✕</button>
                </div>
                <textarea
                  style={{ ...S.ta, minHeight: 72, fontSize: 12 }}
                  value={d.content || ""}
                  onChange={(e) => updateContent(i, e.target.value)}
                  placeholder="Adicionar ou editar conteúdo do documento..."
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Upload direto de arquivo (funciona no site) ── */}
      <div style={{ marginBottom: 20 }}>
        <label style={{ fontSize: 12, color: "#c9a84c", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: 10 }}>
          📁 Subir arquivo (PDF ou imagem)
        </label>
        <input
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,.webp"
          onChange={onFileUpload}
          style={{ display: "block", width: "100%", padding: "10px 14px", background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 8, color: "#c5d8ec", fontSize: 13, cursor: "pointer" }}
        />
        <p style={{ fontSize: 11, color: "#64748b", marginTop: 6 }}>
          PDFs e imagens são enviados ao backend e lidos diretamente pela IA · até 5 arquivos por análise
        </p>
      </div>

      {/* Seletor de template */}
      {addingIdx === null ? (
        <div>
          <div style={{ fontSize: 12, color: "#c9a84c", fontWeight: 600, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            ＋ Ou descrever documento manualmente
          </div>
          <div style={S.templateGrid}>
            {DOC_TEMPLATES.map((t, i) => (
              <button key={i} style={S.templateBtn} onClick={() => { setAddingIdx(i); setDraftContent(""); }}>
                <span style={{ fontSize: 22, display: "block", marginBottom: 4 }}>{t.icon}</span>
                <span style={{ fontSize: 11, color: "#c5d8ec", lineHeight: 1.3 }}>{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div style={S.manualBox}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 22 }}>{DOC_TEMPLATES[addingIdx].icon}</span>
            <span style={{ fontSize: 14, color: "#c9a84c", fontWeight: 600 }}>{DOC_TEMPLATES[addingIdx].label}</span>
          </div>

          {DOC_TEMPLATES[addingIdx].isBase64 && (
            <div style={{ background: "#0d2d1a", border: "1px solid #166534", borderRadius: 8, padding: 14, marginBottom: 14, fontSize: 12, color: "#86efac", lineHeight: 1.7 }}>
              <strong>📋 Como usar no Chrome:</strong><br />
              1. Instale <strong>"PDF to Base64 Converter"</strong> (PDFs) ou <strong>"Base64Coder"</strong> (imagens) na Chrome Web Store<br />
              2. Abra a extensão e selecione seu arquivo<br />
              3. Clique em <strong>"Copy Base64"</strong> (ou Ctrl+Shift+C)<br />
              4. Cole aqui com <strong>Ctrl+V</strong><br />
              <span style={{ color: "#4ade80", fontSize: 11 }}>✓ O arquivo deve começar com "data:application/pdf;base64,..." ou "data:image/..."</span>
            </div>
          )}

          <label style={S.lbl}>
            {DOC_TEMPLATES[addingIdx].isBase64 ? "Cole o Base64 aqui" : "Descreva o conteúdo do documento"}
          </label>
          <textarea
            style={{ ...S.ta, minHeight: DOC_TEMPLATES[addingIdx].isBase64 ? 90 : 130, fontFamily: DOC_TEMPLATES[addingIdx].isBase64 ? "monospace" : "'DM Sans', sans-serif", fontSize: DOC_TEMPLATES[addingIdx].isBase64 ? 11 : 13 }}
            value={draftContent}
            onChange={(e) => setDraftContent(e.target.value)}
            placeholder={DOC_TEMPLATES[addingIdx].placeholder}
            autoFocus
          />
          {DOC_TEMPLATES[addingIdx].isBase64 && draftContent.startsWith("data:") && (
            <div style={{ fontSize: 11, color: "#22c55e", marginTop: 6 }}>
              ✅ Base64 detectado — tipo: {draftContent.split(";")[0].replace("data:", "")} · tamanho: ~{Math.round(draftContent.length * 0.75 / 1024)} KB
            </div>
          )}
          {DOC_TEMPLATES[addingIdx].isBase64 && draftContent && !draftContent.startsWith("data:") && (
            <div style={{ fontSize: 11, color: "#f87171", marginTop: 6 }}>
              ⚠️ Não parece um Base64 válido. Certifique-se de copiar o conteúdo completo incluindo "data:..."
            </div>
          )}
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            <button style={S.btnSec} onClick={() => { setAddingIdx(null); setDraftContent(""); }}>Cancelar</button>
            <button style={S.btnPri} onClick={() => addDoc(DOC_TEMPLATES[addingIdx])}>
              Confirmar documento
            </button>
          </div>
        </div>
      )}

      <div style={{ ...S.navRow, marginTop: 24 }}>
        <button style={S.btnSec} onClick={onBack}>← Voltar</button>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <button style={{ ...S.btnAnalyze, opacity: loading ? 0.7 : 1 }} onClick={onAnalyze} disabled={loading}>
            {loading
              ? <span style={{ display: "flex", alignItems: "center", gap: 10 }}><Spin /> Analisando...</span>
              : "⚖️  Gerar Análise com IA"}
          </button>
          {loading && loadingStage && (
            <div style={{ fontSize: 11, color: "#c9a84c", letterSpacing: "0.03em" }}>{loadingStage}</div>
          )}
        </div>
      </div>
      {error && <div style={S.errBox}>{error}</div>}
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────

const S = {
  root: { fontFamily: "'DM Sans', system-ui, sans-serif", background: "#080f1a", minHeight: "100vh", color: "#e2e8f0" },
  header: { background: "#0a1628", borderBottom: "1px solid #1e3a5f", padding: "0 20px" },
  hInner: { maxWidth: 920, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0" },
  logo: { display: "flex", alignItems: "center", gap: 12 },
  logoMark: { fontSize: 30, color: "#c9a84c", lineHeight: 1 },
  logoName: { fontFamily: "'Playfair Display'", fontSize: 21, fontWeight: 900, color: "#e2e8f0", letterSpacing: "0.04em" },
  logoSub: { fontSize: 10, color: "#64748b", letterSpacing: "0.07em", textTransform: "uppercase", marginTop: 2 },
  aiTag: { fontSize: 10, color: "#c9a84c", border: "1px solid #c9a84c44", borderRadius: 4, padding: "3px 9px", letterSpacing: "0.06em" },
  stepsBar: { background: "#0a1628", borderBottom: "1px solid #1e3a5f", padding: "12px 20px", display: "flex", justifyContent: "center", alignItems: "center", overflowX: "auto", gap: 0 },
  stepWrap: { display: "flex", alignItems: "center" },
  stepBtn: { display: "flex", alignItems: "center", gap: 7, opacity: 0.45, transition: "opacity 0.2s" },
  stepBtnActive: { opacity: 1 },
  stepBtnDone: { opacity: 0.75, cursor: "pointer" },
  stepDot: { width: 32, height: 32, borderRadius: "50%", background: "#1e3a5f", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 },
  stepDotActive: { background: "#c9a84c", boxShadow: "0 0 10px #c9a84c55" },
  stepDotDone: { background: "#14532d", color: "#22c55e" },
  stepLabel: { fontSize: 11, color: "#64748b", whiteSpace: "nowrap", letterSpacing: "0.04em" },
  stepLine: { width: 32, height: 1, margin: "0 6px", transition: "background 0.3s", flexShrink: 0 },
  main: { maxWidth: 920, margin: "28px auto", padding: "0 14px" },
  card: { background: "#0d1f35", border: "1px solid #1e3a5f", borderRadius: 12, padding: "28px 28px", marginBottom: 20, boxShadow: "0 4px 20px #00000033" },
  cardTitle: { fontFamily: "'Playfair Display'", fontSize: 20, fontWeight: 700, color: "#e2e8f0", marginBottom: 6 },
  cardDesc: { color: "#64748b", fontSize: 13, marginBottom: 22, lineHeight: 1.6 },
  lbl: { display: "block", fontSize: 11, color: "#64748b", marginBottom: 5, letterSpacing: "0.06em", textTransform: "uppercase" },
  inp: { width: "100%", background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 6, padding: "9px 13px", color: "#e2e8f0", fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "'DM Sans', sans-serif" },
  sel: { width: "100%", background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 6, padding: "9px 13px", color: "#e2e8f0", fontSize: 13, outline: "none", boxSizing: "border-box", fontFamily: "'DM Sans', sans-serif" },
  ta: { width: "100%", background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 6, padding: "11px 13px", color: "#e2e8f0", fontSize: 13, outline: "none", boxSizing: "border-box", resize: "vertical", lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" },
  fg: { marginBottom: 16 },
  checkGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px 20px", marginBottom: 16 },
  catInfo: { display: "flex", alignItems: "flex-start", gap: 10, background: "#0a1628", border: "1px solid #1e3a5f", borderLeft: "3px solid #c9a84c", borderRadius: 8, padding: "12px 14px", marginTop: 10, fontSize: 13, color: "#94a3b8", lineHeight: 1.5 },
  catInfoIcon: { fontSize: 18, flexShrink: 0 },
  catInfoText: { lineHeight: 1.6 },
  templateGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 4 },
  templateBtn: { background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 10, padding: "14px 8px", cursor: "pointer", textAlign: "center", transition: "border-color 0.15s", fontFamily: "'DM Sans', sans-serif" },
  docCard: { background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 10, padding: "14px 14px 10px" },
  manualBox: { background: "#0a1628", border: "1px solid #1e3a5f", borderLeft: "3px solid #c9a84c", borderRadius: 8, padding: 18, marginBottom: 4 },
  docRow: { display: "flex", alignItems: "center", gap: 10, background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 8, padding: "9px 13px" },
  docLbl: { flex: 1, background: "#0d1f35", border: "1px solid #1e3a5f", borderRadius: 4, padding: "6px 10px", color: "#e2e8f0", fontSize: 12, outline: "none", fontFamily: "'DM Sans', sans-serif" },
  docDel: { background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 15, padding: 4 },
  guideBox: { background: "#0a1628", border: "1px solid #1e3a5f", borderLeft: "3px solid #c9a84c", borderRadius: 8, padding: 18, marginBottom: 24 },
  navRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, paddingTop: 18, borderTop: "1px solid #1e3a5f" },
  btnPri: { background: "#c9a84c", color: "#080f1a", border: "none", borderRadius: 6, padding: "10px 22px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.03em" },
  btnSec: { background: "transparent", color: "#64748b", border: "1px solid #1e3a5f", borderRadius: 6, padding: "10px 18px", fontSize: 13, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" },
  btnAnalyze: { background: "#1e3a5f", color: "#c9a84c", border: "2px solid #c9a84c", borderRadius: 6, padding: "12px 26px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.03em" },
  errBox: { background: "#7f1d1d22", border: "1px solid #ef4444", borderRadius: 6, padding: "10px 14px", color: "#fca5a5", fontSize: 12, marginTop: 14 },
  infoBox: { background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 8, padding: 16, fontSize: 13, color: "#c5d8ec", lineHeight: 1.8 },
  peticaoBox: { background: "#0a1628", border: "2px solid #c9a84c33", borderRadius: 10, padding: 18, marginBottom: 10 },
  urgBadge: { display: "inline-block", background: "#7f1d1d", color: "#fca5a5", borderRadius: 4, padding: "4px 10px", fontSize: 11, fontWeight: 700, marginTop: 6 },
  legalItem: { background: "#0a1628", border: "1px solid #1e3a5f", borderRadius: 8, padding: "13px 15px" },
  alertItem: { background: "#7f1d1d22", border: "1px solid #7f1d1d44", borderRadius: 6, padding: "9px 13px", color: "#fca5a5", fontSize: 12, lineHeight: 1.5, display: "flex", gap: 8, alignItems: "flex-start" },
  secHeader: { width: "100%", background: "#0a1628", border: "none", padding: "11px 15px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", color: "#c9a84c", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", fontFamily: "'DM Sans', sans-serif", textAlign: "left" },
  footer: { textAlign: "center", padding: "18px 20px", fontSize: 11, color: "#1e3a5f", borderTop: "1px solid #1e3a5f", background: "#0a1628", marginTop: 30 },
  clearBtn: { background: "transparent", border: "1px solid #1e3a5f", borderRadius: 5, color: "#64748b", fontSize: 11, padding: "4px 10px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.03em" },
  restoreBanner: { background: "#0d2d1a", border: "1px solid #166534", borderBottom: "none", padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12, color: "#86efac" },
  restoreDismiss: { background: "none", border: "none", color: "#86efac", cursor: "pointer", fontSize: 14, padding: "0 4px" },
  modalOverlay: { position: "fixed", inset: 0, background: "#000000bb", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: 20 },
  modalBox: { background: "#0d1f35", border: "1px solid #ef444444", borderRadius: 12, padding: 28, maxWidth: 380, width: "100%", boxShadow: "0 8px 40px #00000088" },
  modalTitle: { fontFamily: "'Playfair Display'", fontSize: 18, color: "#e2e8f0", marginBottom: 10 },
  modalDesc: { fontSize: 13, color: "#94a3b8", lineHeight: 1.6, marginBottom: 20 },
};
