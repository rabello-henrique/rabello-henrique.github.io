/*
  Lista de certificados.
  Para adicionar um, copie uma linha e preencha os campos:
    titulo, instituicao, data, grupo ("bi" | "dados" | "automacao" | "fiscal" | "outros"),
    destaque (true = aparece em cartão no topo),
    imagem (opcional: caminho na pasta certificados/, sem o "-thumb"),
    link   (opcional: página oficial de verificação),
    status (opcional: ex. "Em andamento").
*/
const CERTIFICADOS = [
  // ---- Destaques ----
  { titulo: "DP-600T00: Engenheiro de análise do Microsoft Fabric", instituicao: "Microsoft", data: "2026", grupo: "dados", destaque: true, status: "Em andamento" },
  { titulo: "Semana Databricks 2.0", instituicao: "Engenharia de Dados Academy", data: "Fev 2026", grupo: "dados", destaque: true,
    imagem: "certificados/semana-databricks-2-0.jpg",
    link: "https://meuscursos.engenhariadedadosacademy.com/verify/dcff8447c01e6bb39d625d3b38d8d4a7a67ca19e" },
  { titulo: "Data Analytics and Warehousing with Databricks", instituicao: "Databricks Academy", data: "Nov 2024", grupo: "dados", destaque: true,
    imagem: "certificados/databricks-data-analytics.jpg" },
  { titulo: "Introduction to Data Modeling for Power BI", instituicao: "SQLBI", data: "Set 2021", grupo: "bi", destaque: true,
    imagem: "certificados/sqlbi-modelagem.jpg" },
  { titulo: "Introducing DAX", instituicao: "SQLBI", data: "Set 2021", grupo: "bi", destaque: true,
    imagem: "certificados/sqlbi-dax.jpg" },
  { titulo: "Power Query Avançado (9h)", instituicao: "Joviano Silveira Treinamentos", data: "Mai 2023", grupo: "bi", destaque: true,
    imagem: "certificados/power-query-avancado.jpg" },
  { titulo: "Workshop Power BI AI Skills", instituicao: "Gerson Viergutz · DashMaker", data: "Set 2026", grupo: "bi", destaque: true,
    imagem: "certificados/power-bi-skills.jpg" },
  { titulo: "Git e GitHub", instituicao: "Hashtag Treinamentos", data: "Nov 2026", grupo: "automacao", destaque: true,
    imagem: "certificados/git-github.jpg",
    link: "https://portal.hashtagtreinamentos.com/certificate/verify/git-henr1794248282974c2e62afc" },

  // ---- Engenharia e Ciência de Dados ----
  { titulo: "Introdução à Ciência de Dados: Redes Complexas", instituicao: "ENAP", data: "Abr 2025", grupo: "dados",
    imagem: "certificados/enap-redes-complexas.jpg" },
  { titulo: "Lógica de Programação com Python", instituicao: "Joviano Silveira Treinamentos", data: "Jun 2022", grupo: "dados",
    imagem: "certificados/python-joviano.jpg" },

  // ---- Business Intelligence ----
  { titulo: "Power BI Impressionador (54h)", instituicao: "Hashtag Treinamentos", data: "Set 2021", grupo: "bi",
    imagem: "certificados/power-bi-hashtag.jpg" },
  { titulo: "DAX Tools", instituicao: "SQLBI", data: "Set 2021", grupo: "bi",
    imagem: "certificados/sqlbi-dax-tools.jpg" },
  { titulo: "Linguagem SQL com Power Query (27h)", instituicao: "Joviano Silveira Treinamentos", data: "Fev 2023", grupo: "bi",
    imagem: "certificados/sql-power-query.jpg" },
  { titulo: "Power Query: Guia Definitivo (20h)", instituicao: "Joviano Silveira Treinamentos", data: "Dez 2022", grupo: "bi",
    imagem: "certificados/power-query-guia.jpg" },
  { titulo: "Filtros Avançados com SQL e Power Query (tabelas temporárias)", instituicao: "Joviano Silveira Treinamentos", data: "Fev 2023", grupo: "bi",
    imagem: "certificados/filtros-sql-power-query.jpg" },
  { titulo: "Chega de IF gago! Técnicas para aumentar a performance", instituicao: "Joviano Silveira Treinamentos", data: "Jun 2024", grupo: "bi",
    imagem: "certificados/if-gago-joviano.jpg" },
  { titulo: "Curso Básico de Power BI (10h)", instituicao: "Erick Jefferson", data: "Set 2023", grupo: "bi",
    imagem: "certificados/power-bi-basico.jpg" },
  { titulo: "Power BI Revolution (8h)", instituicao: "DATAB", data: "Fev 2022", grupo: "bi",
    imagem: "certificados/power-bi-revolution.jpg" },
  { titulo: "Decifrando linguagem M e DAX (Power BI Elite)", instituicao: "DATAB", data: "Jul 2021", grupo: "bi",
    imagem: "certificados/m-dax-datab.jpg" },
  { titulo: "5 passos simples para criar cálculos complexos no Power BI", instituicao: "DATAB", data: "Jul 2020", grupo: "bi",
    imagem: "certificados/5-passos-datab.jpg" },

  // ---- Automação ----
  { titulo: "VBA Impressionador (87h)", instituicao: "Hashtag Treinamentos", data: "Ago 2026", grupo: "automacao",
    imagem: "certificados/vba-hashtag.jpg",
    link: "https://portal.hashtagtreinamentos.com/certificate/verify/vba-henr1785973693920edd49f50" },
  { titulo: "Introdução à Power Platform", instituicao: "Ronan Vico", data: "Jun 2022", grupo: "automacao",
    imagem: "certificados/power-platform.jpg" },
  { titulo: "VBA Básico", instituicao: "Ronan Vico", data: "Mai 2022", grupo: "automacao",
    imagem: "certificados/vba-ronan-vico.jpg" },
  { titulo: "Automação Residencial com Home Assistant", instituicao: "LNPBR", data: "Dez 2025", grupo: "automacao",
    imagem: "certificados/home-assistant.jpg" },

  // ---- Fiscal ----
  { titulo: "CEII: Especialização em Tributos Indiretos (48h)", instituicao: "CONFEB / Live University", data: "Out 2018", grupo: "fiscal",
    imagem: "certificados/ceii-confeb.jpg" },
  { titulo: "Congresso Nacional de Inteligência Fiscal e SPED (CONAFISCAL)", instituicao: "CONAFISCAL", data: "Out 2018", grupo: "fiscal",
    imagem: "certificados/conafiscal.jpg" },
  { titulo: "EFD-Reinf", instituicao: "Socion Treinamento e Desenvolvimento", data: "Jun 2018", grupo: "fiscal",
    imagem: "certificados/efd-reinf.jpg" },
  { titulo: "Auditoria Digital", instituicao: "e-Auditoria", data: "Jun 2018", grupo: "fiscal",
    imagem: "certificados/auditoria-digital.jpg" },
  { titulo: "eSocial, EFD-Reinf e DCTFWeb", instituicao: "Socion Treinamento e Desenvolvimento", data: "Mai 2018", grupo: "fiscal",
    imagem: "certificados/esocial-reinf-dctfweb.jpg" },

  // ---- Outros ----
  { titulo: "Startup Weekend Videira", instituicao: "Techstars · Sebrae", data: "Jun 2022", grupo: "outros",
    imagem: "certificados/startup-weekend-videira.jpg" },
];

const GRUPOS = {
  dados: "Engenharia e Ciência de Dados",
  bi: "Business Intelligence",
  automacao: "Automação e ferramentas",
  fiscal: "Formação fiscal (carreira anterior)",
  outros: "Outros",
};
