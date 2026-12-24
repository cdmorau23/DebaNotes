/** BP round catalog: teams, speaker roles, comparisons, and score descriptors. */
export const teamNamesByLang = {
  AG: { es: "Alta de Gobierno", en: "Opening Government" },
  AO: { es: "Alta de Oposición", en: "Opening Opposition" },
  BG: { es: "Baja de Gobierno", en: "Closing Government" },
  BO: { es: "Baja de Oposición", en: "Closing Opposition" }
};
export const teamDisplayCodes = {
  AG: { es: "AG", en: "OG" },
  AO: { es: "AO", en: "OO" },
  BG: { es: "BG", en: "CG" },
  BO: { es: "BO", en: "CO" }
};
export const speakerDisplayCodes = {
  PM: { es: "PM", en: "PM" },
  LO: { es: "LO", en: "LO" },
  VPM: { es: "VPM", en: "DPM" },
  VLO: { es: "VLO", en: "DLO" },
  EG: { es: "EG", en: "MG" },
  EO: { es: "EO", en: "MO" },
  LG: { es: "LG", en: "GW" },
  "LátO": { es: "LátO", en: "OW" }
};
export const speakerRolesByLang = {
  PM: { es: "Primera Ministra", en: "Prime Minister" },
  LO: { es: "Líder de Oposición", en: "Leader of Opposition" },
  VPM: { es: "Vice Primera Ministra", en: "Deputy Prime Minister" },
  VLO: { es: "Vice Lideresa de Oposición", en: "Deputy Leader of Opposition" },
  EG: { es: "Extensionista de Gobierno", en: "Member of Government" },
  EO: { es: "Extensionista de Oposición", en: "Member of Opposition" },
  LG: { es: "Látigo de Gobierno", en: "Government Whip" },
  "LátO": { es: "Látigo de Oposición", en: "Opposition Whip" }
};

export const teams = {
  AG: { name: teamNamesByLang.AG.es, speakers: ["PM", "VPM"] },
  AO: { name: teamNamesByLang.AO.es, speakers: ["LO", "VLO"] },
  BG: { name: teamNamesByLang.BG.es, speakers: ["EG", "LG"] },
  BO: { name: teamNamesByLang.BO.es, speakers: ["EO", "LátO"] }
};

export const speakers = [
  { id: "PM", team: "AG", role: speakerRolesByLang.PM.es },
  { id: "LO", team: "AO", role: speakerRolesByLang.LO.es },
  { id: "VPM", team: "AG", role: speakerRolesByLang.VPM.es },
  { id: "VLO", team: "AO", role: speakerRolesByLang.VLO.es },
  { id: "EG", team: "BG", role: speakerRolesByLang.EG.es },
  { id: "EO", team: "BO", role: speakerRolesByLang.EO.es },
  { id: "LG", team: "BG", role: speakerRolesByLang.LG.es },
  { id: "LátO", team: "BO", role: speakerRolesByLang["LátO"].es }
];

export const comparisons = [
  ["AG", "AO"], ["AG", "BG"], ["BG", "AO"],
  ["AG", "BO"], ["AO", "BO"], ["BG", "BO"]
];
export const defaultComparisons = comparisons.slice();
export const comparisonNodes = { AG: [7, 7], AO: [33, 7], BG: [7, 25], BO: [33, 25] };

// Tabla de oradores: Manual CMUDE 2026, apéndice A, pp. 68–69 (ES) / WUDC Ottawa 2027 Edition (EN).
export const scoreRangesByLang = {
  es: [
    [95, 100, [
      "Probablemente uno de los mejores discursos de debate presentado en la historia.",
      "Es increíblemente difícil pensar en respuestas satisfactorias para cualquiera de los argumentos presentados.",
      "Argumentos perfectos y totalmente convincentes."
    ]],
    [92, 94, [
      "Un discurso increíble, indudablemente uno de los mejores que el panel ha visto jamás.",
      "Se involucra de forma increíblemente efectiva con los principales temas del debate, y presenta argumentos excepcionales que necesitan respuestas brillantes para ser vencidos.",
      "No hay errores o defectos significativos en el discurso."
    ]],
    [89, 91, [
      "Argumentos brillantes que se involucran de forma muy efectiva con los principales temas del debate.",
      "Los argumentos son significativamente bien explicados y ejemplificados, y requieren respuestas extremadamente sofisticadas para ser derrotados.",
      "Únicamente hay problemas menores, pero no afectan la fortaleza de los argumentos presentados."
    ]],
    [86, 88, [
      "Los argumentos se involucran con los temas principales del debate y son sumamente convincentes.",
      "No presenta fallas lógicas, y se requieren respuestas sofisticadas para vencer los argumentos presentados.",
      "Únicamente hay pequeñas fallas o errores mínimos, pero casi insignificantes en los argumentos."
    ]],
    [83, 85, [
      "Los argumentos se involucran con los temas principales del debate y son muy convincentes.",
      "Los argumentos tienen explicaciones muy sólidas que requieren respuestas fuertes para ser vencidos.",
      "En pocas ocasiones fallan en responder de forma suficiente a argumentos bien construidos, pero las fallas en el discurso son muy limitadas."
    ]],
    [79, 82, [
      "Los argumentos son relevantes, y se involucran con los principales temas del debate.",
      "Los argumentos están bien construidos, carecen de fallas lógicas evidentes y están bien explicados.",
      "Los argumentos podrían llegar a ser vulnerables a buenas respuestas."
    ]],
    [76, 78, [
      "Los argumentos son mayoritariamente relevantes y se involucran con la mayoría de temas principales del debate.",
      "En ocasiones, pero no con frecuencia, los argumentos pueden tener fallas en algunas explicaciones y un análisis simplista que es vulnerable a respuestas competentes.",
      "Es claro, por lo que se puede seguir y por tanto darle crédito."
    ]],
    [73, 75, [
      "Los argumentos son mayoritariamente relevantes, aunque pueden fallar en involucrarse de manera suficiente con uno o varios temas relevantes para el debate.",
      "Los argumentos son lógicos, pero tienden a ser simplistas, con algunas fallas lógicas y son vulnerables a respuestas competentes.",
      "Es suficientemente claro como para poder seguirlo y darle crédito."
    ]],
    [70, 72, [
      "Los argumentos son frecuentemente relevantes.",
      "Los argumentos tienen algunas explicaciones, pero con regularidad hay fallas lógicas evidentes y/o significativas.",
      "A veces es difícil de seguir, y por tanto, dar crédito a la totalidad del discurso."
    ]],
    [67, 69, [
      "Usualmente, los argumentos son relevantes.",
      "Casi todos los argumentos tienen algunas explicaciones, pero estas tienen fallas lógicas evidentes y significativas.",
      "A veces es claro, pero generalmente es difícil de seguir, y por tanto, es difícil dar crédito al material presentado."
    ]],
    [64, 66, [
      "Algunos de los argumentos presentados son relevantes.",
      "Los argumentos generalmente tienen pocas explicaciones, pero estas presentan fallas lógicas significativas.",
      "Frecuentemente es poco claro, lo que dificulta darle mucho crédito al discurso."
    ]],
    [61, 63, [
      "Ocasionalmente se presentan algunas afirmaciones relevantes, y la mayoría son construidas y presentadas como argumentos.",
      "Ocasionalmente, las afirmaciones se presentan como explicaciones, pero estas tienen fallas lógicas muy significativas.",
      "Frecuentemente es poco claro y confuso, lo que dificulta darle mucho crédito al discurso."
    ]],
    [58, 60, [
      "Pocas veces las afirmaciones son relevantes.",
      "Las afirmaciones no son construidas y presentadas como argumentos. Puede haber algunos esfuerzos por presentar explicaciones, pero estas son muy vagas.",
      "Es muy difícil de seguir, lo que dificulta darle mucho crédito al discurso."
    ]],
    [55, 57, [
      "Se presentan un par de afirmaciones casi nunca relevantes.",
      "Las afirmaciones no son construidas y presentadas como razonamientos. Son más observaciones.",
      "El discurso es difícil de seguir casi en su totalidad, lo que dificulta darle mucho crédito."
    ]],
    [50, 54, [
      "El contenido es irrelevante.",
      "El contenido no presenta nada que sugiera análisis.",
      "Es imposible seguir el discurso en su mayoría, lo que hace difícil darle crédito alguno."
    ]]
  ],
  en: [
    [95, 100, [
      "Plausibly one of the best debating speeches ever given.",
      "It is incredibly difficult to think up satisfactory responses to any of the arguments made.",
      "Flawless and compelling arguments."
    ]],
    [92, 94, [
      "An incredible speech, undoubtedly one of the best at the competition.",
      "Successfully engaging with the core issues of the debate, arguments exceptionally well made, and it would take a brilliant set of responses to defeat the arguments.",
      "There are no flaws of any significance."
    ]],
    [89, 91, [
      "Brilliant arguments successfully engage with the main issues in the round.",
      "Arguments are very well-explained and illustrated, and demand extremely sophisticated responses in order to be defeated.",
      "Only very minor problems, if any, but they do not affect the strength of the claims made."
    ]],
    [86, 88, [
      "Arguments engage with core issues of the debate, and are highly compelling.",
      "No logical gaps, and sophisticated responses required to defeat the arguments.",
      "Only minor flaws in arguments."
    ]],
    [83, 85, [
      "Arguments address the core issues of the debate.",
      "Arguments have strong explanations, which demand a strong response from other speakers in order to defeat the arguments.",
      "May occasionally fail to fully respond to very well-made arguments; but flaws in the speech are limited."
    ]],
    [79, 82, [
      "Arguments are relevant, and address the core issues in the debate.",
      "Arguments well made without obvious logical gaps, and are all well explained.",
      "May be vulnerable to good responses."
    ]],
    [76, 78, [
      "Arguments are almost exclusively relevant, and address most of the core issues.",
      "Occasionally, but not often, arguments may slip into: (i) deficits in explanation, (ii) simplistic argumentation vulnerable to competent responses or (iii) peripheral or irrelevant arguments.",
      "Clear to follow, and thus credit."
    ]],
    [73, 75, [
      "Arguments are almost exclusively relevant, although may fail to address one or more core issues sufficiently.",
      "Arguments are logical, but tend to be simplistic and vulnerable to competent responses.",
      "Clear enough to follow, and thus credit."
    ]],
    [70, 72, [
      "Arguments are frequently relevant.",
      "Arguments have some explanation, but there are regular significant logical gaps.",
      "Sometimes difficult to follow, and thus credit fully."
    ]],
    [67, 69, [
      "Arguments are generally relevant.",
      "Arguments almost all have explanations, but almost all have significant logical gaps.",
      "Sometimes clear, but generally difficult to follow and thus credit the speaker for their material."
    ]],
    [64, 66, [
      "Some arguments made that are relevant.",
      "Arguments generally have explanations, but have significant logical gaps.",
      "Often unclear, which makes it hard to give the speech much credit."
    ]],
    [61, 63, [
      "Some relevant claims, and most will be formulated as arguments.",
      "Arguments have occasional explanations, but these have significant logical gaps.",
      "Frequently unclear and confusing; which makes it hard to give the speech much credit."
    ]],
    [58, 60, [
      "Claims are occasionally relevant.",
      "Claims are not be formulated as arguments, but there may be some suggestion towards an explanation.",
      "Hard to follow, which makes it hard to give the speech much credit."
    ]],
    [55, 57, [
      "One or two marginally relevant claims.",
      "Claims are not formulated as arguments, and are instead are just comments.",
      "Hard to follow almost in its entirety, which makes it hard to give the speech much credit."
    ]],
    [50, 54, [
      "Content is not relevant.",
      "Content does not go beyond claims, and is both confusing and confused.",
      "Very hard to follow in its entirety, which makes it hard to give the speech any credit."
    ]]
  ]
};
