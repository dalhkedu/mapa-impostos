/* ============================================================
   Brasil Transparente — Catálogo de Tributos 2026 (docs/)
   Espelho ampliado de data/taxData.ts com schema jurídico:
   sigla, nome_completo, esfera, categoria, base_legal (artigo
   específico da CF/88 ou CTN), aliquotas (faixas e variações
   por UF/município), fato_gerador, contribuinte, periodicidade
   e destinacao (para onde vai a arrecadação, com percentuais
   aproximados e vinculações legais).

   Cobertura: 12 federais + 6 estaduais + 6 municipais = 24.
   Valores EDUCATIVOS/APROXIMADOS — conferir legislação vigente.
   ============================================================ */
window.TAXES = [
  /* ============ FEDERAIS (12) ============ */
  {
    id: "cesta-basica",
    sigla: "Cesta Básica",
    nome_completo: "Cesta Básica Nacional Isenta",
    esfera: "Federal",
    categoria: "Consumo",
    base_legal: "EC 132/2023; LC 214/2025, arts. 11 a 13 (alíquota zero CBS/IBS)",
    aliquotas: "0% de CBS e IBS sobre itens da lista nacional; redução de 40% em demais itens essenciais",
    fato_gerador: "Consumo de itens essenciais como arroz, feijão, carnes, frutas e verduras",
    contribuinte: "Consumidor final (recolhimento pelo fornecedor, regime não cumulativo)",
    periodicidade: "Operação a operação (apuração mensal do fornecedor)",
    destinacao: [
      { label: "Poder de compra das famílias", pct: "renúncia", icon: "fa-basket-shopping", note: "Renúncia de receita com efeito redistributivo; compensação via política de segurança alimentar" },
      { label: "Transição do IVA Dual", pct: "n/a", icon: "fa-arrows-rotate", note: "Antes da reforma, ICMS variava por UF; agora é zero em todo o país (LC 214/2025)" }
    ],
    historico: "Criada pela EC 132/2023 para garantir segurança alimentar.",
    criador: "Congresso Nacional",
    descricao: "Regime especial de alíquota zero para produtos da Cesta Básica Nacional. Garante que os alimentos mais essenciais não paguem CBS ou IBS.",
    status_reforma: "Novo (Pós-Reforma)",
    icone: "fa-basket-shopping",
    curiosidade: "Antes da reforma, a cesta básica tinha tributos federais zerados, mas o ICMS estadual variava muito entre os estados. Agora é zero em todo o país."
  },
  {
    id: "irpf",
    sigla: "IRPF",
    nome_completo: "Imposto sobre a Renda das Pessoas Físicas",
    esfera: "Federal",
    categoria: "Renda",
    base_legal: "CF/88, art. 153, III; CTN, arts. 43 a 45; Lei 7.713/1988",
    aliquotas: "Progressivo: 0% a 27,5% (em 2026, isenção até R$ 5.000/mês; redutor até R$ 7.350 — Lei 15.270/2025)",
    fato_gerador: "Obtenção de renda e proventos de qualquer natureza acima do limite legal",
    contribuinte: "Pessoa física residente no país (ou que aufira renda de fonte brasileira)",
    periodicidade: "Retenção na fonte mensal + declaração anual de ajustes",
    destinacao: [
      { label: "Saúde (SUS)", pct: "~13% da receita de impostos da União", icon: "fa-heart-pulse", note: "Piso de aplicação em ações e serviços públicos de saúde (EC 29/2000; LC 141/2012)" },
      { label: "Previdência e assistência", pct: "~30% do orçamento federal", icon: "fa-people-roof", note: "Seguridade social (CF, arts. 194-195); verba não carimbada, mas maior destino" },
      { label: "Educação", pct: "mín. 18% da receita de impostos", icon: "fa-school", note: "Aplicação mínima da União em educação (CF, art. 212)" },
      { label: "Transferências FPM/FPE", pct: "~70% do IR + IPI", icon: "fa-right-left", note: "CF, art. 159: 48% FPE, 22,5% FPM, 2,5% programas Norte/Nordeste" }
    ],
    historico: "Criado oficialmente em 1922.",
    criador: "Presidente Arthur Bernardes",
    descricao: "Imposto progressivo sobre o ganho de cidadãos.",
    status_reforma: "Permanece",
    icone: "fa-user-tie"
  },
  {
    id: "inss-patronal",
    sigla: "INSS Patronal",
    nome_completo: "Contribuição Previdenciária Patronal",
    esfera: "Federal",
    categoria: "Trabalho",
    base_legal: "CF/88, art. 195, I, a; Lei 8.212/1991, art. 22",
    aliquotas: "20% sobre a folha + RAT (1% a 3%) + entidades de terceiros (~2,5% a 5,8%), total típico ~27% a 30%",
    fato_gerador: "Pagamento de remuneração a segurados do RGPS (folha salarial)",
    contribuinte: "Empregador e empresa que paga remuneração a pessoa física",
    periodicidade: "Mensal (GPS/DCTFWeb até o dia 20)",
    destinacao: [
      { label: "Previdência (RGPS)", pct: "~60% da arrecadação", icon: "fa-people-roof", note: "Aposentadorias e benefícios previdenciários (CF, art. 201)" },
      { label: "Sistema S (Sesi, Senai, Sesc, Senac)", pct: "~1,5% + 1% + 0,2%", icon: "fa-screwdriver-wrench", note: "Destinação legal obrigatória sobre a folha (Decreto-lei 4.048/1942 e correlatos)" },
      { label: "Salário-educação e INCRA", pct: "~2,7%", icon: "fa-graduation-cap", note: "Contribuições sociais de destinação legal vinculada (CF, art. 212, §5º)" }
    ],
    historico: "Parte do sistema de Seguridade Social consolidado na CF/88.",
    criador: "Governo Federal",
    descricao: "Encargo pago pelas empresas para financiar a previdência social dos trabalhadores.",
    status_reforma: "Permanece",
    icone: "fa-users-gear",
    curiosidade: "É um dos maiores custos da folha de pagamento no Brasil, geralmente correspondendo a 20% sobre o total dos salários."
  },
  {
    id: "fgts",
    sigla: "FGTS",
    nome_completo: "Fundo de Garantia do Tempo de Serviço",
    esfera: "Federal",
    categoria: "Trabalho",
    base_legal: "CF/88, art. 7º, III; Lei 8.036/1990",
    aliquotas: "8% do salário mensal (10% na rescisão sem justa causa, com multa)",
    fato_gerador: "Vínculo empregatício — depósito mensal obrigatório em conta vinculada",
    contribuinte: "Empregador (titularidade da conta é do trabalhador)",
    periodicidade: "Mensal (até o dia 20)",
    destinacao: [
      { label: "Habitação popular (MCMV)", pct: "~60% das aplicações", icon: "fa-house-chimney", note: "Financiamento habitacional de baixa renda (Lei 8.036/1990, art. 5º)" },
      { label: "Saneamento básico", pct: "~25%", icon: "fa-droplet", note: "Obras de água e esgoto via agentes financeiros (Lei 11.445/2006)" },
      { label: "Infraestrutura urbana", pct: "~15%", icon: "fa-road", note: "Transporte urbano e mobilidade (Lei 12.587/2012)" }
    ],
    historico: "Criado em 1966 para substituir a estabilidade decenal no emprego.",
    criador: "Governo Castelo Branco",
    descricao: "Embora seja um direito do trabalhador, funciona como um encargo compulsório sobre a folha para financiar obras públicas.",
    status_reforma: "Permanece",
    icone: "fa-shield-heart",
    curiosidade: "O dinheiro do FGTS é a principal fonte de recursos para empréstimos habitacionais de baixa renda no Brasil."
  },
  {
    id: "salario-educacao",
    sigla: "Salário-Edu",
    nome_completo: "Contribuição Social do Salário-Educação",
    esfera: "Federal",
    categoria: "Trabalho",
    base_legal: "CF/88, art. 212, §5º; Decreto 6.003/2006",
    aliquotas: "2,5% sobre a folha de pagamento das empresas vinculadas ao RGPS",
    fato_gerador: "Folha de pagamento de empresas obrigadas à contribuição previdenciária",
    contribuinte: "Empresa contribuinte da seguridade social",
    periodicidade: "Mensal (recolhida junto com a guia da previdência)",
    destinacao: [
      { label: "Educação básica pública", pct: "100%", icon: "fa-school", note: "Programas do FNDE: PNATE, transporte escolar, infraestrutura (CF, art. 212, §5º)" },
      { label: "Alfabetização e EJA", pct: "parcela vinculada", icon: "fa-book-open", note: "Prioridade legal para educação de jovens e adultos" }
    ],
    historico: "Criado em 1964 para auxiliar o financiamento do ensino público.",
    criador: "União Federal",
    descricao: "Contribuição destinada ao financiamento de projetos, programas e ações da educação básica pública.",
    status_reforma: "Permanece",
    icone: "fa-graduation-cap"
  },
  {
    id: "rat",
    sigla: "RAT",
    nome_completo: "Risco Ambiental do Trabalho (SAT)",
    esfera: "Federal",
    categoria: "Trabalho",
    base_legal: "CF/88, art. 195, II; Lei 8.213/1991, arts. 20-22; Decreto 3.048/1999",
    aliquotas: "1% (leve), 2% (médio) ou 3% (grave) conforme grau de risco da atividade (FAP pode variar de 0,5 a 2,0)",
    fato_gerador: "Exposição de trabalhadores a agentes nocivos / atividade econômica de risco",
    contribuinte: "Empregador com trabalhadores no RGPS",
    periodicidade: "Mensal",
    destinacao: [
      { label: "Benefícios acidentários", pct: "100%", icon: "fa-helmet-safety", note: "Aposentadoria especial, auxílio-doença e pensão por acidente de trabalho (Lei 8.213/1991)" },
      { label: "Previdência Social", pct: "via RGPS", icon: "fa-people-roof", note: "Integra o financiamento da seguridade (CF, art. 194)" }
    ],
    historico: "Substituiu o antigo Seguro de Acidente de Trabalho (SAT).",
    criador: "Previdência Social",
    descricao: "Alíquota que varia conforme o risco da atividade da empresa, financiando aposentadorias especiais e auxílios-doença acidentários.",
    status_reforma: "Permanece",
    icone: "fa-helmet-safety"
  },
  {
    id: "irpj",
    sigla: "IRPJ",
    nome_completo: "Imposto sobre a Renda das Pessoas Jurídicas",
    esfera: "Federal",
    categoria: "Renda",
    base_legal: "CF/88, art. 153, III; CTN, arts. 57 a 63; Lei 4.506/1964",
    aliquotas: "15% sobre o lucro + adicional de 10% (total efetivo ~25%); Simples Nacional: 6% a 15,5% (Anexo II)",
    fato_gerador: "Obtenção de lucro real, presumido ou arbitrado",
    contribuinte: "Pessoas jurídicas domiciliadas no país",
    periodicidade: "Trimestral (presumido) ou anual com estimativas mensais (real)",
    destinacao: [
      { label: "Orçamento federal (não vinculado)", pct: "100%", icon: "fa-vault", note: "IRPJ é imposto não carimbado; a União distribui conforme LOA" },
      { label: "Transferências FPM/FPE", pct: "~70% do IR + IPI", icon: "fa-right-left", note: "CF, art. 159: parcelas obrigatórias a Estados, DF e Municípios" },
      { label: "Saúde e previdência", pct: "maiores rubricas", icon: "fa-heart-pulse", note: "Aplicação mínima em saúde (EC 29/2000) e Seguridade" }
    ],
    historico: "Instituído em 1943 junto com a consolidação das leis de renda.",
    criador: "Getúlio Vargas",
    descricao: "A principal forma do Estado taxar a riqueza gerada pelas empresas.",
    status_reforma: "Permanece",
    icone: "fa-building-shield"
  },
  {
    id: "csll",
    sigla: "CSLL",
    nome_completo: "Contribuição Social sobre o Lucro Líquido",
    esfera: "Federal",
    categoria: "Renda",
    base_legal: "CF/88, art. 195, I, c; Lei 7.689/1988",
    aliquotas: "9% em regra; 15% seguros; 20% bancos e instituições financeiras",
    fato_gerador: "Lucro líquido contábil do período-base das empresas",
    contribuinte: "Pessoas jurídicas em geral (exceto Simples, que recolhe no DAS)",
    periodicidade: "Trimestral ou anual, acompanhando o IRPJ",
    destinacao: [
      { label: "Saúde pública", pct: "parcela relevante", icon: "fa-heart-pulse", note: "Financiamento da Seguridade Social (CF, arts. 194-195)" },
      { label: "Previdência Social", pct: "parcela relevante", icon: "fa-people-roof", note: "RGPS — verba carimbada para o bem-estar social" },
      { label: "Assistência Social", pct: "saldo", icon: "fa-hand-holding-heart", note: "SUAS e benefícios socioassistenciais (LOAS)" }
    ],
    historico: "Criada pela CF/88 para financiar a Seguridade Social.",
    criador: "Assembleia Constituinte",
    descricao: "Acompanha o IRPJ, mas sua verba é carimbada para o bem-estar social.",
    status_reforma: "Permanece",
    icone: "fa-hand-holding-dollar"
  },
  {
    id: "cbs",
    sigla: "CBS",
    nome_completo: "Contribuição sobre Bens e Serviços",
    esfera: "Federal",
    categoria: "Consumo",
    base_legal: "EC 132/2023; LC 214/2025 (substitui PIS/Pasep e Cofins)",
    aliquotas: "Alíquota geral de referência ~26,5%; redução de 40% (saúde, educação, segurança) e 60% (agro, cultura); 0% cesta básica",
    fato_gerador: "Consumo de bens e serviços (fato gerador no destino, não cumulativo)",
    contribuinte: "Fornecedor de bens ou serviços",
    periodicidade: "Mensal",
    destinacao: [
      { label: "Seguridade Social", pct: "herança do PIS/Cofins", icon: "fa-people-roof", note: "Sucessor das finalidades de saúde, previdência e assistência (CF, art. 195)" },
      { label: "Salário-educação e FGTS (via complementação)", pct: "parcela vinculada", icon: "fa-graduation-cap", note: "LC 214/2025 preserva destinações do modelo anterior na transição" }
    ],
    historico: "Reforma Tributária de 2023.",
    criador: "Congresso Nacional",
    descricao: "Substitui PIS e COFINS no nível federal. Possui alíquota zero para itens da cesta básica nacional e medicamentos essenciais.",
    status_reforma: "Novo (Pós-Reforma)",
    icone: "fa-cart-shopping"
  },
  {
    id: "ii",
    sigla: "II",
    nome_completo: "Imposto de Importação",
    esfera: "Federal",
    categoria: "Consumo",
    base_legal: "CF/88, art. 153, I; CTN, arts. 75 a 85; TEC (Resoluções GECEX/CAMEX)",
    aliquotas: "0% a 35% conforme a NCM (Tarifa Externa Comum do Mercosul); picos pontuais acima por salvaguardas",
    fato_gerador: "Entrada de mercadoria estrangeira no território nacional",
    contribuinte: "Importador (pessoa física ou jurídica)",
    periodicidade: "Operação a operação (no desembaraço aduaneiro)",
    destinacao: [
      { label: "Tesouro Nacional", pct: "100%", icon: "fa-vault", note: "Imposto não vinculado; função extrafiscal de proteção industrial e balança comercial" },
      { label: "Política comercial", pct: "efeito", icon: "fa-scale-balanced", note: "Alíquotas ajustadas por decreto para proteger a indústria nacional" }
    ],
    historico: "Remonta aos tempos coloniais, regulamentado em 1966.",
    criador: "União Federal",
    descricao: "Utilizado para controlar a balança comercial e proteger empresas locais.",
    status_reforma: "Permanece",
    icone: "fa-ship",
    curiosidade: "É um imposto extra-fiscal: o governo muda a alíquota para controlar a economia sem precisar de nova lei."
  },
  {
    id: "ie",
    sigla: "IE",
    nome_completo: "Imposto de Exportação",
    esfera: "Federal",
    categoria: "Consumo",
    base_legal: "CF/88, art. 153, II; CTN, arts. 81 a 85; Decreto-lei 1.578/1977",
    aliquotas: "Raramente cobrado; alíquota variável fixada pelo Executivo (até o limite legal)",
    fato_gerador: "Saída de mercadoria nacional ou nacionalizada do território",
    contribuinte: "Exportador",
    periodicidade: "Operação a operação (no despacho de exportação)",
    destinacao: [
      { label: "Tesouro Nacional", pct: "100%", icon: "fa-vault", note: "Finalidade extrafiscal: controle cambial e estabilidade de preços internos" }
    ],
    historico: "Regulado pelo Decreto-Lei 1.578/77.",
    criador: "União Federal",
    descricao: "Raramente aplicado, exceto em produtos como armas ou peles de animais.",
    status_reforma: "Permanece",
    icone: "fa-plane-departure"
  },
  {
    id: "itr",
    sigla: "ITR",
    nome_completo: "Imposto sobre a Propriedade Territorial Rural",
    esfera: "Federal",
    categoria: "Patrimônio",
    base_legal: "CF/88, art. 153, VI; Lei 9.393/1996",
    aliquotas: "Progressivo: 0,03% a 22% do valor da terra nua, conforme área e grau de utilização",
    fato_gerador: "Propriedade, domínio útil ou posse de imóvel rural",
    contribuinte: "Proprietário, titular do domínio útil ou possuidor a qualquer título",
    periodicidade: "Anual (declaração DITR)",
    destinacao: [
      { label: "Município de situação do imóvel", pct: "50% (100% se fiscalizar)", icon: "fa-city", note: "CF, art. 153, §4º — repartição constitucional obrigatória" },
      { label: "União", pct: "50% (ou 0%)", icon: "fa-landmark", note: "Arrecadação federal remanescente" },
      { label: "Reforma agrária (efeito)", pct: "incentivo", icon: "fa-wheat-awn", note: "Alíquotas maiores punem terras improdutivas (função social, CF art. 186)" }
    ],
    historico: "Previsto desde a Constituição de 1891.",
    criador: "União Federal",
    descricao: "O equivalente ao IPTU para quem tem fazendas e terras no campo.",
    status_reforma: "Permanece",
    icone: "fa-wheat-awn"
  },

  /* ============ ESTADUAIS (6) ============ */
  {
    id: "icms",
    sigla: "ICMS",
    nome_completo: "Imposto sobre Circulação de Mercadorias e Serviços",
    esfera: "Estadual",
    categoria: "Consumo",
    base_legal: "CF/88, art. 155, II; LC 87/1996 (Lei Kandir); transição para IBS: EC 132/2023",
    aliquotas: "Alíquota padrão 17% a 25% conforme a UF (SP 18%, RJ 22%, MG 18%); operações interestaduais 7% ou 12%; reduções setoriais por convênio CONFAZ",
    fato_gerador: "Circulação de mercadorias, energia elétrica, comunicações e transporte interestadual/municipal",
    contribuinte: "Empresas contribuintes (substituição tributária antecipa o recolhimento)",
    periodicidade: "Mensal (apuração por regime de débito e crédito)",
    destinacao: [
      { label: "FUNDEB", pct: "20% da cota estadual", icon: "fa-graduation-cap", note: "ADCT, art. 60 (EC 108/2020): 20% do produto do ICMS vai ao fundo da educação básica" },
      { label: "Transferências aos municípios", pct: "~20% a 25%", icon: "fa-city", note: "CF, art. 158, IV: 75% por valor adicionado + 25% proporcional às exportações" },
      { label: "Saúde (Fundo Estadual)", pct: "mín. 12% da receita de impostos", icon: "fa-heart-pulse", note: "Piso de aplicação em saúde dos Estados (EC 29/2000; LC 141/2012)" },
      { label: "Segurança, transporte e dívida", pct: "restante orçamentário", icon: "fa-shield-halved", note: "Alocação pela LOA estadual; sem carimbo específico do ICMS" }
    ],
    historico: "Sucessor do ICM, criado em 1965 e consolidado pela CF/88 e Lei Kandir.",
    criador: "Estados e DF",
    descricao: "O maior tributo estadual do país, cobrado sobre quase todas as mercadorias e comunicações. Será unificado ao IBS na transição 2026-2032.",
    status_reforma: "Fundido (IBS/CBS)",
    icone: "fa-truck-fast",
    curiosidade: "A guerra fiscal entre UF por incentivos de ICMS gerou centenas de ações no STF e motivou parte da reforma."
  },
  {
    id: "ibs",
    sigla: "IBS",
    nome_completo: "Imposto sobre Bens e Serviços (subnacional)",
    esfera: "Estadual",
    categoria: "Consumo",
    base_legal: "CF/88, art. 155B (EC 132/2023); LC 214/2025; gestão pelo Comitê Gestor do IBS",
    aliquotas: "Alíquota de referência estimada ~17,7% (combinada entre Estado e Município); período de teste em 2026-2028",
    fato_gerador: "Operações com bens e serviços no âmbito estadual e municipal",
    contribuinte: "Fornecedor de bens ou serviços (não cumulativo, crédito amplo)",
    periodicidade: "Mensal",
    destinacao: [
      { label: "Fundos estaduais e municipais", pct: "rateio definido em lei", icon: "fa-landmark", note: "Substitui a arrecadação de ICMS e ISS na transição (2029-2032)" },
      { label: "FUNDEB", pct: "20% da cota", icon: "fa-graduation-cap", note: "ADCT, art. 60: IBS integra a base de transferência à educação básica" }
    ],
    historico: "Unificação de ICMS e ISS.",
    criador: "Reforma 2023",
    descricao: "Parte subnacional do IVA Dual (Estados e Municípios). Isenta a cesta básica de impostos locais.",
    status_reforma: "Novo (Pós-Reforma)",
    icone: "fa-tags"
  },
  {
    id: "ipva",
    sigla: "IPVA",
    nome_completo: "Imposto sobre a Propriedade de Veículos Automotores",
    esfera: "Estadual",
    categoria: "Patrimônio",
    base_legal: "CF/88, art. 155, III; lei de cada UF (ex.: Lei 13.296/2009 em SP)",
    aliquotas: "1% a 4% do valor venal (tabela FIPE) conforme a UF e a espécie: SP — autos 3%, motos 2%; RJ — autos 4%, motos 3%, caminhões 2%",
    fato_gerador: "Propriedade de veículo automotor terrestre, aquático ou aéreo",
    contribuinte: "Proprietário do veículo no início do exercício fiscal",
    periodicidade: "Anual (licenciamento; parcelamento em até 3x na maioria das UFs)",
    destinacao: [
      { label: "Estado", pct: "50%", icon: "fa-landmark", note: "CF, art. 158, III — repartição constitucional obrigatória" },
      { label: "Município de registro", pct: "50%", icon: "fa-city", note: "CF, art. 158, III; em algumas UFs parte vai a fundos locais (ex.: turismo no RJ)" },
      { label: "FUNDEB", pct: "20% da cota estadual", icon: "fa-graduation-cap", note: "ADCT, art. 60: IPVA compõe a base de transferência à educação básica" }
    ],
    historico: "Instituído em 1985.",
    criador: "Estados",
    descricao: "Imposto anual sobre a frota de veículos.",
    status_reforma: "Permanece",
    icone: "fa-car"
  },
  {
    id: "itcmd",
    sigla: "ITCMD",
    nome_completo: "Imposto sobre Transmissão Causa Mortis e Doação",
    esfera: "Estadual",
    categoria: "Patrimônio",
    base_legal: "CF/88, art. 155, I; EC 132/2023 (progressividade obrigatória); Res. 9/1992 SF (limite 8%)",
    aliquotas: "4% a 8% conforme a UF (SP 4%; RJ 4% a 8% progressivo); alíquotas maiores sobre heranças de alto valor após a reforma",
    fato_gerador: "Transmissão por herança (causa mortis) ou doação de bens e direitos",
    contribuinte: "Herdeiro, legatário ou donatário",
    periodicidade: "Evento a evento (no inventário/partilha ou registro da doação)",
    destinacao: [
      { label: "Tesouro estadual", pct: "100%", icon: "fa-landmark", note: "Imposto estadual não vinculado; alocação pela LOA" },
      { label: "FUNDEB", pct: "20% da cota estadual", icon: "fa-graduation-cap", note: "ADCT, art. 60: ITCMD integra a base de transferência à educação" },
      { label: "Redistributividade", pct: "efeito", icon: "fa-scale-balanced", note: "Único tributo brasileiro sobre herança; progressivo desde a EC 132/2023" }
    ],
    historico: "Instituído pela CF/88.",
    criador: "Estados",
    descricao: "Incide sobre a transferência gratuita de patrimônio entre pessoas.",
    status_reforma: "Permanece",
    icone: "fa-box-archive",
    curiosidade: "Na Reforma Tributária de 2023, o ITCMD passou a ser obrigatoriamente progressivo em todo o Brasil."
  },
  {
    id: "tfe",
    sigla: "TFE",
    nome_completo: "Taxa de Fiscalização de Estabelecimentos (estadual)",
    esfera: "Estadual",
    categoria: "Consumo",
    base_legal: "CF/88, art. 145, II; CTN, arts. 77 a 79; códigos estaduais de bombeiros/defesa civil",
    aliquotas: "Valor fixo anual por porte/risco do estabelecimento (varia por UF; tipicamente R$ 100 a R$ 3.000)",
    fato_gerador: "Poder de polícia estadual sobre segurança contra incêndio, funcionamento e atividades de risco",
    contribuinte: "Titular do estabelecimento sujeito à fiscalização (renovação do AVCB/licenciamento)",
    periodicidade: "Anual (renovação)",
    destinacao: [
      { label: "Corpo de Bombeiros / Defesa Civil", pct: "vinculação legal", icon: "fa-fire-extinguisher", note: "Taxas de poder de polícia custeiam o serviço específico e divisível (CTN, art. 77)" },
      { label: "Fundo estadual de segurança pública", pct: "em várias UFs", icon: "fa-shield-halved", note: "Ex.: FISP em diversos estados, alimentado por taxas de fiscalização" }
    ],
    historico: "Decorrente do poder de polícia estadual sobre segurança de estabelecimentos.",
    criador: "Estados",
    descricao: "Taxa cobrada de estabelecimentos sujeitos à fiscalização estadual (AVCB, atividades de risco, licenciamento).",
    status_reforma: "Permanece",
    icone: "fa-store"
  },
  {
    id: "tfa",
    sigla: "TFA",
    nome_completo: "Taxa de Fiscalização Ambiental (estadual)",
    esfera: "Estadual",
    categoria: "Consumo",
    base_legal: "CF/88, art. 145, II; LC 140/2011 (competência dos Estados); leis ambientais estaduais (ex.: FEAM/MG, INEA/RJ, FEEMA/RJ)",
    aliquotas: "Variável por porte, potencial poluidor e atividade (taxas de licenciamento por empreendimento)",
    fato_gerador: "Atividade efetiva de poder de polícia ambiental (licenciamento, monitoramento, controle)",
    contribuinte: "Empreendimento ou atividade sujeita a licenciamento ambiental estadual",
    periodicidade: "Anual ou por renovação de licença",
    destinacao: [
      { label: "Fundo estadual de meio ambiente", pct: "destinação legal", icon: "fa-leaf", note: "Ex.: FEMAR (RJ), FEAM/FECOP (MG) — custeio da fiscalização ambiental" },
      { label: "Órgão ambiental (SEMAs/Ibama articulado)", pct: "vinculação", icon: "fa-tree", note: "LC 140/2011 organiza o SISNAMA; taxas remuneram o poder de polícia" }
    ],
    historico: "Consolidada com a descentralização ambiental da LC 140/2011.",
    criador: "Estados",
    descricao: "Taxa cobrada de atividades potencialmente poluidoras pelo poder de polícia ambiental estadual.",
    status_reforma: "Permanece",
    icone: "fa-temperature-arrow-up"
  },

  /* ============ MUNICIPAIS (6) ============ */
  {
    id: "iptu",
    sigla: "IPTU",
    nome_completo: "Imposto sobre a Propriedade Predial e Territorial Urbana",
    esfera: "Municipal",
    categoria: "Patrimônio",
    base_legal: "CF/88, art. 156, I; CTN, arts. 32 a 33; código tributário municipal",
    aliquotas: "0,3% a 3% do valor venal conforme o município (ex.: SP residencial ~1%, não residencial ~2,5%); progressividade em razão do uso (EC 29/2000)",
    fato_gerador: "Propriedade, domínio útil ou posse de bem imóvel urbano",
    contribuinte: "Proprietário, titular do domínio útil ou possuidor",
    periodicidade: "Anual (recolhimento parcelado mensal típico)",
    destinacao: [
      { label: "FUNDEB", pct: "20% da cota municipal", icon: "fa-graduation-cap", note: "ADCT, art. 60: 20% do produto do IPTU vai à educação básica" },
      { label: "Educação municipal", pct: "mín. 25% da receita de impostos", icon: "fa-school", note: "CF, art. 212 — aplicação mínima dos Municípios" },
      { label: "Saúde (Fundo Municipal)", pct: "mín. 15% da receita de impostos", icon: "fa-heart-pulse", note: "EC 29/2000; LC 141/2012 — piso municipal em saúde" },
      { label: "Saneamento e mobilidade", pct: "parcela orçamentária", icon: "fa-road", note: "Planos municipais de saneamento (Lei 14.026/2020) e mobilidade (Lei 12.587/2012)" }
    ],
    historico: "Herança da Décima Urbana colonial.",
    criador: "Municípios",
    descricao: "Imposto municipal sobre o valor venal das construções.",
    status_reforma: "Permanece",
    icone: "fa-building"
  },
  {
    id: "itbi",
    sigla: "ITBI",
    nome_completo: "Imposto sobre Transmissão de Bens Imóveis",
    esfera: "Municipal",
    categoria: "Patrimônio",
    base_legal: "CF/88, art. 156, II e §1º; CTN, arts. 35 a 42; legislação municipal (alíquota máxima fixada pelo Senado Federal)",
    aliquotas: "2% a 5% do valor da transação conforme o município (SP 3%, RJ 3%, BH 2,5%; alíquota progressiva possível)",
    fato_gerador: "Transmissão onerosa inter vivos de bens imóveis (compra e venda, dação em pagamento)",
    contribuinte: "Adquirente (comprador), salvo disposição em contrário",
    periodicidade: "Operação a operação (registro em cartório)",
    destinacao: [
      { label: "Tesouro municipal", pct: "100%", icon: "fa-city", note: "Imposto não vinculado; alocação pela LOA do município" },
      { label: "FUNDEB", pct: "20% da cota municipal", icon: "fa-graduation-cap", note: "ADCT, art. 60: ITBI compõe a base de transferência à educação" },
      { label: "Habitação (em vários municípios)", pct: "vinculação local", icon: "fa-house", note: "Fundos municipais de habitação de interesse social recebem repasses" }
    ],
    historico: "Consolidado na CF/88.",
    criador: "Municípios",
    descricao: "Pago pelo comprador no registro do imóvel.",
    status_reforma: "Permanece",
    icone: "fa-file-invoice-dollar"
  },
  {
    id: "iss",
    sigla: "ISS",
    nome_completo: "Imposto Sobre Serviços de Qualquer Natureza",
    esfera: "Municipal",
    categoria: "Consumo",
    base_legal: "CF/88, art. 156, III; LC 116/2003 (lista de serviços)",
    aliquotas: "2% a 5% sobre o preço do serviço conforme o município (limite máximo de 5% — LC 116, art. 8º)",
    fato_gerador: "Prestação de serviços listados na LC 116/2003 (mais de 40 itens)",
    contribuinte: "Prestador do serviço (município de execução; retenção pelo tomador em vários casos)",
    periodicidade: "Mensal (apuração pelo prestador ou retenção na fonte)",
    destinacao: [
      { label: "FUNDEB", pct: "20% da cota municipal", icon: "fa-graduation-cap", note: "ADCT, art. 60: 20% do produto do ISS vai à educação básica" },
      { label: "Saúde municipal", pct: "mín. 15% da receita de impostos", icon: "fa-heart-pulse", note: "EC 29/2000; LC 141/2012" },
      { label: "Cultura e serviços urbanos", pct: "parcela orçamentária", icon: "fa-masks-theater", note: "Fundos municipais de cultura (SNC) e manutenção de serviços locais" }
    ],
    historico: "Sucessor do ISSQN da CF/67; lista unificada pela LC 116/2003.",
    criador: "Municípios",
    descricao: "Tributo sobre serviços como engenharia, TI, educação, saúde privada e reparação.",
    status_reforma: "Fundido (IBS/CBS)",
    icone: "fa-screwdriver-wrench",
    curiosidade: "A guerra do ISS entre municípios por domicílio de prestadores (TI, planos de saúde) gerou centenas de ações no STF."
  },
  {
    id: "issqn-fixo",
    sigla: "ISSQN-Fixo",
    nome_completo: "ISSQN sobre Serviços Específicos (regime fixo)",
    esfera: "Municipal",
    categoria: "Renda",
    base_legal: "CF/88, art. 156, III; LC 116/2003, arts. 3º e 16 (estabelecimento único) e itens 7.x (construção civil)",
    aliquotas: "Valor fixo anual por profissional/sociedade (ex.: R$ 100 a R$ 1.500 por município) ou 2% a 5% com retenção na construção civil",
    fato_gerador: "Exercício de profissão regulamentada em estabelecimento único ou prestação de serviços específicos (obras, liminares)",
    contribuinte: "Sociedades profissionais uniprofissionais, autônomos com estabelecimento, construtoras",
    periodicidade: "Anual (fixo) ou por obra/serviço (retenção)",
    destinacao: [
      { label: "Tesouro municipal", pct: "100%", icon: "fa-city", note: "Recolhido no domicílio do prestador (regra LC 116, art. 3º)" },
      { label: "FUNDEB", pct: "20% da cota municipal", icon: "fa-graduation-cap", note: "ADCT, art. 60 — mesma base do ISS" }
    ],
    historico: "Regime especial consolidado pela LC 116/2003 para sociedades profissionais.",
    criador: "Municípios",
    descricao: "Modalidade do ISS: valor fixo para sociedades uniprofissionais (advogados, médicos, contadores) e recolhimento específico em obras.",
    status_reforma: "Fundido (IBS/CBS)",
    icone: "fa-briefcase"
  },
  {
    id: "tlp",
    sigla: "TLP",
    nome_completo: "Taxa de Limpeza Pública (coleta de resíduos)",
    esfera: "Municipal",
    categoria: "Consumo",
    base_legal: "CF/88, art. 145, II; CTN, art. 77; Lei 11.445/2006 e Lei 14.026/2020 (marco do saneamento); STF Tema 973",
    aliquotas: "Valor por metragem/frente do imóvel ou faixa de consumo (ex.: R$ 30 a R$ 200/mês conforme o município)",
    fato_gerador: "Serviço público específico e divisível de coleta, remoção e destinação de resíduos sólidos",
    contribuinte: "Usuário direto ou indireto do serviço (proprietário/ocupante do imóvel)",
    periodicidade: "Mensal ou trimestral (carne do IPTU em muitos municípios)",
    destinacao: [
      { label: "Manejo de resíduos sólidos", pct: "100% (custeio)", icon: "fa-trash-can-arrow-up", note: "Coleta, transbordo e destinação final; metas do plano municipal de saneamento (Lei 14.026/2020)" },
      { label: "Fundo municipal de meio ambiente", pct: "em vários municípios", icon: "fa-leaf", note: "Reaplicação em limpeza urbana e áreas verdes" }
    ],
    historico: "Base legal reforçada pelo novo marco do saneamento (Lei 14.026/2020).",
    criador: "Municípios",
    descricao: "Taxa que custeia a coleta e destinação do lixo domiciliar; STF admite cobrança dimensionada pelo imóvel (Tema 973).",
    status_reforma: "Permanece",
    icone: "fa-trash-can"
  },
  {
    id: "tml",
    sigla: "TML",
    nome_completo: "Taxa de Iluminação Pública Municipal (COSIP)",
    esfera: "Municipal",
    categoria: "Consumo",
    base_legal: "CF/88, art. 149-A (EC 39/2002); STF ADI 5.155 (alternativa taxa x contribuição)",
    aliquotas: "Faixas por potência contratada (residencial típico: R$ 5 a R$ 50/mês; varia por município)",
    fato_gerador: "Serviço de iluminação pública e sua expansão/manutenção",
    contribuinte: "Consumidores de energia elétrica (recolhimento na conta de luz pela distribuidora)",
    periodicidade: "Mensal (fatura de energia)",
    destinacao: [
      { label: "Iluminação pública", pct: "100% (vinculada)", icon: "fa-lightbulb", note: "CF, art. 149-A: custeio exclusivo de iluminação de vias, praças e logradouros" },
      { label: "Eficiência energética", pct: "parcela permitida", icon: "fa-solar-panel", note: "Muitos municípios preveem modernização LED no plano de iluminação" }
    ],
    historico: "Criada pela EC 39/2002 para tirar a iluminação pública do orçamento geral.",
    criador: "Municípios",
    descricao: "Encargo municipal cobrado na conta de luz para manter e expandir a iluminação das vias públicas.",
    status_reforma: "Permanece",
    icone: "fa-street-light"
  }
];

window.GLOSSARY = [
  { term: "Alíquota", definition: "Percentual aplicado sobre a base de cálculo." },
  { term: "Base de Cálculo", definition: "Valor sobre o qual se aplica a alíquota." },
  { term: "Tributo", definition: "Gênero que inclui impostos, taxas e contribuições." },
  { term: "Extra-fiscalidade", definition: "Quando um tributo é usado para regular a economia, e não apenas para arrecadar." },
  { term: "FUNDEB", definition: "Fundo de manutenção da educação básica alimentado por 20% de ICMS, IPVA, ITCMD, IPTU, ITBI e ISS (ADCT, art. 60)." },
  { term: "FPM", definition: "Fundo de Participação dos Municípios: 22,5% do IR + IPI repartidos pela União (CF, art. 159, II)." },
  { term: "FPE", definition: "Fundo de Participação dos Estados: 48% do IR + IPI (CF, art. 159, I)." },
  { term: "Poder de polícia", definition: "Atividade estatal que limita direitos em favor do coletivo; fundamento das taxas (CF, art. 145, II)." }
];
