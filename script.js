"use strict";

const requiredElement = (id) => {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`NexusLead Pro is missing the required #${id} element.`);
  }
  return element;
};

const totalRevenueInput = requiredElement("total-revenue");
const averageOrderValueInput = requiredElement("average-order-value");
const languageSelect = requiredElement("language");
const currencySelect = requiredElement("currency");
const startDateInput = requiredElement("start-date");
const endDateInput = requiredElement("end-date");
const emailResponseRateInput = requiredElement("email-response-rate");
const meetingResponseRateInput = requiredElement("meeting-response-rate");
const emailResponseOutput = requiredElement("email-response-output");
const meetingResponseOutput = requiredElement("meeting-response-output");
const calculatorError = requiredElement("calculator-error");
const amountInputs = [totalRevenueInput, averageOrderValueInput];
const monthlyBars = requiredElement("monthlyBars");
const chartContainer = document.querySelector(".chart-container");
const chartYAxisLabels = document.querySelectorAll(".chart-y-axis span");
const chartTooltip = requiredElement("chart-tooltip");

if (!chartContainer || chartYAxisLabels.length !== 5) {
  throw new Error("NexusLead Pro requires a chart container with five y-axis labels.");
}

const localeByLanguage = {
  en: "en-US",
  bg: "bg-BG",
  es: "es-ES",
  ja: "ja-JP",
};

const translations = {
  en: {
    workspace: "Workspace",
    campaignSetup: "Campaign setup",
    language: "Language",
    currency: "Currency",
    campaignDates: "Campaign dates",
    startDate: "Start date",
    endDate: "End date",
    dateRangeRequired: "Select both a start and end date.",
    dateRangeOrder: "The end date must be on or after the start date.",
    totalRevenue: "Total revenue",
    averageOrderValue: "Average order value",
    forecastReady: "Forecast ready to update",
    openAccountMenu: "Open account menu",
    forecast: "Forecast",
    campaignOverview: "Campaign overview",
    campaignTitle: "Campaign",
    newCampaign: "New campaign",
    campaignPerformance: "Campaign performance",
    sixMonthBreakdown: "6-month breakdown",
    lastSixMonths: "Last 6 months",
    revenue: "Revenue",
    monthlyProspects: "Monthly prospects",
    monthlyLeads: "Monthly leads",
    monthlyCustomers: "Monthly customers",
    fineTune: "Fine-tune your forecast",
    responseRates: "Response rates",
    prospectResponseRate: "Prospect Response Rate",
    leadResponseRate: "Lead Response Rate",
    atGlance: "At a glance",
    pipelineMetrics: "Pipeline metrics",
    projectedFunnel: "Your projected campaign funnel",
    prospects: "Prospects",
    leads: "Leads",
    customers: "Customers",
    ofPipelineVolume: "of pipeline volume",
    ofProspects: "of prospects",
    ofLeads: "of leads",
    lookingGood: "Looking good!",
    insight: "Your pipeline forecast updates as you adjust campaign inputs.",
  },
  bg: {
    workspace: "Работно пространство",
    campaignSetup: "Настройка на кампания",
    language: "Език",
    currency: "Валута",
    campaignDates: "Дати на кампанията",
    startDate: "Начална дата",
    endDate: "Крайна дата",
    dateRangeRequired: "Изберете начална и крайна дата.",
    dateRangeOrder: "Крайната дата трябва да е след или на началната дата.",
    totalRevenue: "Общи приходи",
    averageOrderValue: "Средна стойност на поръчката",
    forecastReady: "Прогнозата е готова за актуализиране",
    openAccountMenu: "Отвори менюто на профила",
    forecast: "Прогноза",
    campaignOverview: "Преглед на кампанията",
    campaignTitle: "Кампания",
    newCampaign: "Нова кампания",
    campaignPerformance: "Представяне на кампанията",
    sixMonthBreakdown: "Разбивка за 6 месеца",
    lastSixMonths: "Последните 6 месеца",
    revenue: "Приходи",
    monthlyProspects: "Месечни потенциални клиенти",
    monthlyLeads: "Месечни лийдове",
    monthlyCustomers: "Месечни клиенти",
    fineTune: "Настройте прогнозата си",
    responseRates: "Процент на отговор",
    prospectResponseRate: "Процент на отговор от потенциални клиенти",
    leadResponseRate: "Процент на отговор от лийдове",
    atGlance: "Накратко",
    pipelineMetrics: "Метрики на pipeline",
    projectedFunnel: "Вашата прогнозна sales funnel",
    prospects: "Потенциални клиенти",
    leads: "Лийдове",
    customers: "Клиенти",
    ofPipelineVolume: "от обема на pipeline",
    ofProspects: "от потенциалните клиенти",
    ofLeads: "от лийдовете",
    lookingGood: "Изглежда добре!",
    insight: "Прогнозата се актуализира, когато променяте параметрите на кампанията.",
  },
  es: {
    workspace: "Espacio de trabajo",
    campaignSetup: "Configuración de campaña",
    language: "Idioma",
    currency: "Moneda",
    campaignDates: "Fechas de la campaña",
    startDate: "Fecha de inicio",
    endDate: "Fecha de finalización",
    dateRangeRequired: "Selecciona una fecha de inicio y una de finalización.",
    dateRangeOrder: "La fecha de finalización debe ser igual o posterior a la fecha de inicio.",
    totalRevenue: "Ingresos totales",
    averageOrderValue: "Valor promedio del pedido",
    forecastReady: "Pronóstico listo para actualizar",
    openAccountMenu: "Abrir menú de la cuenta",
    forecast: "Pronóstico",
    campaignOverview: "Resumen de campaña",
    campaignTitle: "Campaña",
    newCampaign: "Nueva campaña",
    campaignPerformance: "Rendimiento de campaña",
    sixMonthBreakdown: "Desglose de 6 meses",
    lastSixMonths: "Últimos 6 meses",
    revenue: "Ingresos",
    monthlyProspects: "Prospectos mensuales",
    monthlyLeads: "Clientes potenciales mensuales",
    monthlyCustomers: "Clientes mensuales",
    fineTune: "Ajusta tu pronóstico",
    responseRates: "Tasas de respuesta",
    prospectResponseRate: "Tasa de respuesta de prospectos",
    leadResponseRate: "Tasa de respuesta de leads",
    atGlance: "De un vistazo",
    pipelineMetrics: "Métricas del pipeline",
    projectedFunnel: "Tu embudo de campaña proyectado",
    prospects: "Prospectos",
    leads: "Clientes potenciales",
    customers: "Clientes",
    ofPipelineVolume: "del volumen del pipeline",
    ofProspects: "de los prospectos",
    ofLeads: "de los clientes potenciales",
    lookingGood: "¡Muy bien!",
    insight: "Tu pronóstico se actualiza al ajustar los datos de la campaña.",
  },
  ja: {
    workspace: "ワークスペース",
    campaignSetup: "キャンペーン設定",
    language: "言語",
    currency: "通貨",
    campaignDates: "キャンペーン期間",
    startDate: "開始日",
    endDate: "終了日",
    dateRangeRequired: "開始日と終了日の両方を選択してください。",
    dateRangeOrder: "終了日は開始日以降にしてください。",
    totalRevenue: "総売上",
    averageOrderValue: "平均注文額",
    forecastReady: "予測を更新できます",
    openAccountMenu: "アカウントメニューを開く",
    forecast: "予測",
    campaignOverview: "キャンペーン概要",
    campaignTitle: "キャンペーン",
    newCampaign: "新しいキャンペーン",
    campaignPerformance: "キャンペーンの実績",
    sixMonthBreakdown: "6か月の内訳",
    lastSixMonths: "過去6か月",
    revenue: "売上",
    monthlyProspects: "月別の見込み客",
    monthlyLeads: "月別のリード",
    monthlyCustomers: "月別の顧客",
    fineTune: "予測を調整",
    responseRates: "反応率",
    prospectResponseRate: "見込み客の応答率",
    leadResponseRate: "リードの応答率",
    atGlance: "概要",
    pipelineMetrics: "パイプライン指標",
    projectedFunnel: "予測されたキャンペーンファネル",
    prospects: "見込み客",
    leads: "リード",
    customers: "顧客",
    ofPipelineVolume: "パイプライン全体",
    ofProspects: "見込み客に対する割合",
    ofLeads: "リードに対する割合",
    lookingGood: "順調です！",
    insight: "キャンペーンの入力値を調整すると予測が更新されます。",
  },
};

const textBySelector = {
  en: {
    ".sidebar--settings .eyebrow": "workspace",
    "#settings-title": "campaignSetup",
    'label[for="language"]': "language",
    'label[for="currency"]': "currency",
    ".date-fields legend": "campaignDates",
    'label[for="start-date"]': "startDate",
    'label[for="end-date"]': "endDate",
    'label[for="total-revenue"]': "totalRevenue",
    'label[for="average-order-value"]': "averageOrderValue",
    ".sidebar__footer span:last-child": "forecastReady",
    ".profile-button": null,
    ".breadcrumb span:not([aria-hidden])": "workspace",
    ".breadcrumb strong": "forecast",
    ".campaign-header .eyebrow": "campaignOverview",
    "#campaign-title": "campaignTitle",
    ".button--primary": "newCampaign",
    ".breakdown-card .eyebrow": "campaignPerformance",
    "#breakdown-title": "sixMonthBreakdown",
    ".breakdown-card .button--secondary": "lastSixMonths",
    ".chart-legend > span:nth-child(1)": "prospects",
    ".chart-legend > span:nth-child(2)": "leads",
    ".chart-legend > span:nth-child(3)": "customers",
    ".response-card .eyebrow": "fineTune",
    "#response-title": "responseRates",
    'label[for="email-response-rate"]': "prospectResponseRate",
    'label[for="meeting-response-rate"]': "leadResponseRate",
    ".sidebar--metrics .eyebrow": "atGlance",
    "#metrics-title": "pipelineMetrics",
    ".sidebar__description": "projectedFunnel",
    "#prospects-title": "prospects",
    "#leads-title": "leads",
    "#customers-title": "customers",
    ".metric-card:nth-of-type(1) .metric-caption": "ofPipelineVolume",
    ".metric-card:nth-of-type(2) .metric-caption": "ofProspects",
    ".metric-card:nth-of-type(3) .metric-caption": "ofLeads",
    "#insight-title": "lookingGood",
    ".insight-card p": "insight",
  },
};

const applyLanguage = () => {
  const language = languageSelect.value;
  const copy = translations[language] || translations.en;

  document.documentElement.lang = language;
  const mapping = textBySelector.en;
  Object.entries(mapping).forEach(([selector, key]) => {
    if (!key) return;
    document.querySelectorAll(selector).forEach((element) => {
      if (selector === ".metric-card:nth-of-type(1) .metric-caption") {
        const span = element.querySelector("span");
        if (span) {
          element.innerHTML = "";
          element.append(span, ` ${copy[key]}`);
        }
        return;
      }
      if (selector === ".metric-card:nth-of-type(2) .metric-caption" ||
          selector === ".metric-card:nth-of-type(3) .metric-caption") {
        const span = element.querySelector("span");
        if (span) {
          element.innerHTML = "";
          element.append(span, ` ${copy[key]}`);
        }
        return;
      }
      if (selector === ".button--primary") {
        element.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) node.textContent = "";
        });
        element.append(document.createTextNode(copy[key]));
        return;
      }
      if (selector === ".breakdown-card .button--secondary") {
        const arrow = element.querySelector("span");
        element.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) node.textContent = "";
        });
        element.insertBefore(document.createTextNode(copy[key]), arrow);
        return;
      }
      if (selector.startsWith(".chart-legend > span")) {
        const dot = element.querySelector("i");
        element.textContent = "";
        if (dot) element.append(dot);
        element.append(document.createTextNode(copy[key]));
        return;
      }
      element.textContent = copy[key];
    });
  });

  requiredElement("language").setAttribute("aria-label", copy.language);
  document.querySelector(".profile-button").setAttribute("aria-label", copy.openAccountMenu);
};

const getSelectedDateRange = () => {
  const startValue = startDateInput.value;
  const endValue = endDateInput.value;

  if (!startValue && !endValue) {
    return { range: null, error: null };
  }
  if (!startValue || !endValue) {
    return { range: null, error: "dateRangeRequired" };
  }

  const start = new Date(`${startValue}T00:00:00`);
  const end = new Date(`${endValue}T00:00:00`);
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
    return { range: null, error: "dateRangeRequired" };
  }
  if (end < start) {
    return { range: null, error: "dateRangeOrder" };
  }

  return { range: { start, end }, error: null };
};

const positionFinancialObjects = () => {
  const campaignHeader = document.querySelector(".campaign-header");
  requiredElement("financial-object-stage");
  const campaignTitle = requiredElement("campaign-title");
  const campaignEyebrow = document.querySelector(".campaign-header .eyebrow");
  const newCampaignButton = document.querySelector(".campaign-header .button--primary");

  if (!campaignHeader || !campaignEyebrow || !newCampaignButton) {
    throw new Error("NexusLead Pro requires a complete campaign header.");
  }

  campaignHeader.classList.remove("campaign-header--hide-objects");
  if (window.matchMedia("(max-width: 600px)").matches) {
    campaignHeader.classList.remove("campaign-header--tight-objects");
    campaignHeader.style.removeProperty("--financial-objects-left");
    campaignHeader.style.removeProperty("--financial-objects-width");
    return;
  }

  const headerRect = campaignHeader.getBoundingClientRect();
  const titleRange = document.createRange();
  titleRange.selectNodeContents(campaignTitle);
  const titleRight = Math.max(
    titleRange.getBoundingClientRect().right,
    campaignEyebrow.getBoundingClientRect().right,
  );
  const buttonLeft = newCampaignButton.getBoundingClientRect().left;
  const gapStart = titleRight - headerRect.left + 16;
  const gapEnd = buttonLeft - headerRect.left - 16;
  const gapWidth = gapEnd - gapStart;

  if (gapWidth <= 0) {
    campaignHeader.classList.remove("campaign-header--tight-objects");
    campaignHeader.classList.add("campaign-header--hide-objects");
    return;
  }
  if (gapWidth >= 300) {
    campaignHeader.classList.remove("campaign-header--tight-objects");
    campaignHeader.style.removeProperty("--financial-objects-left");
    campaignHeader.style.removeProperty("--financial-objects-width");
    return;
  }

  campaignHeader.style.setProperty("--financial-objects-left", `${gapStart}px`);
  campaignHeader.style.setProperty("--financial-objects-width", `${gapWidth}px`);
  campaignHeader.classList.add("campaign-header--tight-objects");
};

window.addEventListener("resize", positionFinancialObjects);

const updateChartPeriodLabels = (range, error) => {
  const copy = translations[languageSelect.value] || translations.en;
  const breakdownTitle = requiredElement("breakdown-title");
  const campaignTitle = requiredElement("campaign-title");
  const periodLabel = requiredElement("chart-period-label");
  const arrow = periodLabel.querySelector("span");
  const monthCount = range
    ? (range.end.getFullYear() - range.start.getFullYear()) * 12 +
      range.end.getMonth() - range.start.getMonth() + 1
    : 6;

  breakdownTitle.textContent = languageSelect.value === "bg"
    ? `${monthCount}-месечна разбивка`
    : languageSelect.value === "es"
      ? `Desglose de ${monthCount} meses`
      : languageSelect.value === "ja"
        ? `${monthCount}か月の内訳`
        : `${monthCount}-month breakdown`;
  if (error) {
    campaignTitle.textContent = copy.campaignTitle;
  } else {
    const displayedStart = range
      ? new Date(range.start.getFullYear(), range.start.getMonth(), 1)
      : new Date(2026, 0, 1);
    const displayedEnd = range
      ? new Date(range.end.getFullYear(), range.end.getMonth(), 1)
      : new Date(2026, 5, 1);
    const displayedPeriod = new Intl.DateTimeFormat(getLocale(), {
      month: "short",
      year: "numeric",
    }).formatRange(displayedStart, displayedEnd);
    campaignTitle.textContent = displayedPeriod;
  }
  periodLabel.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) node.textContent = "";
  });
  const label = range
    ? new Intl.DateTimeFormat(getLocale(), { month: "short", day: "numeric", year: "numeric" })
      .formatRange(range.start, range.end)
    : error
      ? copy[error]
      : copy.lastSixMonths;
  periodLabel.insertBefore(document.createTextNode(label), arrow);
  positionFinancialObjects();
};

const months = [
  { label: "Jan", name: "January", weight: 0.72 },
  { label: "Feb", name: "February", weight: 0.84 },
  { label: "Mar", name: "March", weight: 0.78 },
  { label: "Apr", name: "April", weight: 1.05 },
  { label: "May", name: "May", weight: 1.18 },
  { label: "Jun", name: "June", weight: 1.43 },
];

const numberElements = {
  prospects: {
    value: requiredElement("prospects-value"),
    progress: requiredElement("prospects-progress"),
    progressLabel: requiredElement("prospects-progress-label"),
  },
  leads: {
    value: requiredElement("leads-value"),
    progress: requiredElement("leads-progress"),
    progressLabel: requiredElement("leads-progress-label"),
  },
  customers: {
    value: requiredElement("customers-value"),
    progress: requiredElement("customers-progress"),
    progressLabel: requiredElement("customers-progress-label"),
  },
};

const lastValidAmounts = new Map(
  amountInputs.map((input) => [input, input.value]),
);

const getLocale = () => localeByLanguage[languageSelect.value] || "en-US";

const isValidAmount = (input) => {
  const text = input.value.trim();
  const amount = Number(text);

  return (
    text !== "" &&
    Number.isFinite(amount) &&
    amount >= 0 &&
    (input !== averageOrderValueInput || amount > 0)
  );
};

const handleAmountInput = (input) => {
  if (isValidAmount(input)) {
    lastValidAmounts.set(input, input.value);
  }
  updateDashboard();
};

const restoreInvalidAmount = (input) => {
  if (!isValidAmount(input)) {
    const lastValidAmount = lastValidAmounts.get(input);
    if (lastValidAmount === undefined) {
      throw new Error(`NexusLead Pro has no valid fallback for #${input.id}.`);
    }
    input.value = lastValidAmount;
  }
  updateDashboard();
};

const formatFiniteNumber = (formatter, value) => {
  if (!Number.isFinite(value)) {
    throw new RangeError("NexusLead Pro cannot format a non-finite number.");
  }
  return formatter.format(value);
};

const formatCurrency = (formatter, value, currency) => {
  if (!Number.isFinite(value)) {
    throw new RangeError("NexusLead Pro cannot format a non-finite currency value.");
  }
  if (Math.abs(value) >= 1e15) {
    return `${currency} ${value.toExponential(2)}`;
  }
  return formatter.format(value);
};

const setInvalid = (input, invalid) => {
  if (invalid) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
};

const updateResponseOutputs = () => {
  emailResponseOutput.textContent = `${emailResponseRateInput.value}%`;
  meetingResponseOutput.textContent = `${meetingResponseRateInput.value}%`;
};

const updateCurrencySymbols = (locale, currency) => {
  const currencyPart = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  })
    .formatToParts(0)
    .find((part) => part.type === "currency");
  const symbol = currencyPart ? currencyPart.value : currency;

  requiredElement("total-revenue-symbol").textContent = symbol;
  requiredElement("average-order-value-symbol").textContent = symbol;
};

const formatPercent = (ratio) => {
  if (!Number.isFinite(ratio)) {
    throw new RangeError("NexusLead Pro cannot format a non-finite percentage.");
  }
  return `${Math.round(ratio)}%`;
};

const setProgress = (metric, count, ratio, numberFormatter) => {
  if (!Number.isFinite(ratio)) {
    throw new RangeError("NexusLead Pro cannot calculate a non-finite progress value.");
  }
  const percentage = Math.max(0, Math.min(100, ratio));
  metric.progress.value = percentage;
  metric.progress.textContent = formatPercent(percentage);
  metric.progressLabel.textContent = formatPercent(percentage);
  metric.value.textContent = formatFiniteNumber(numberFormatter, count);
};

const clearResults = () => {
  Object.values(numberElements).forEach((metric) => {
    metric.value.textContent = "—";
    metric.progress.value = 0;
    metric.progress.textContent = "0%";
    metric.progressLabel.textContent = "—";
  });
  monthlyBars.replaceChildren();
  chartTooltip.hidden = true;
  chartYAxisLabels.forEach((label) => {
    label.textContent = "—";
  });
  const chartLabel = languageSelect.value === "bg"
    ? "Разбивката на приходите за шест месеца не е налична, докато данните са валидни."
    : languageSelect.value === "es"
      ? "El desglose de ingresos de seis meses no está disponible hasta que los datos sean válidos."
      : languageSelect.value === "ja"
        ? "入力値が有効になるまで、6か月の売上内訳は利用できません。"
        : "Six-month revenue breakdown is unavailable until the inputs are valid.";
  chartContainer.setAttribute("aria-label", chartLabel);
};

const niceAxisMaximum = (maximumValue) => {
  if (!Number.isFinite(maximumValue)) {
    throw new RangeError("NexusLead Pro cannot scale a non-finite chart value.");
  }
  if (maximumValue <= 0) {
    return 0;
  }

  const magnitude = 10 ** Math.floor(Math.log10(maximumValue));
  const normalized = maximumValue / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;

  return step * magnitude;
};

const renderMonthlyBreakdown = (prospects, leads, customers, numberFormatter, dateRange) => {
  const locale = getLocale();
  let monthlyMetrics;

  if (dateRange) {
    const start = new Date(dateRange.start.getFullYear(), dateRange.start.getMonth(), dateRange.start.getDate());
    const end = new Date(dateRange.end.getFullYear(), dateRange.end.getMonth(), dateRange.end.getDate());
    const totalDays = Math.round((end - start) / 86400000) + 1;
    monthlyMetrics = [];

    for (
      let monthStart = new Date(start.getFullYear(), start.getMonth(), 1);
      monthStart <= end;
      monthStart = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 1)
    ) {
      const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0);
      const overlapStart = monthStart < start ? start : monthStart;
      const overlapEnd = monthEnd > end ? end : monthEnd;
      const daysInRange = Math.round((overlapEnd - overlapStart) / 86400000) + 1;
      const date = new Date(monthStart.getFullYear(), monthStart.getMonth(), 1);
      const share = daysInRange / totalDays;

      monthlyMetrics.push({
        label: new Intl.DateTimeFormat(locale, { month: "short", year: "2-digit" }).format(date),
        name: new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(date),
        prospects: prospects * share,
        leads: leads * share,
        customers: customers * share,
      });
    }
  } else {
    const weightTotal = months.reduce((sum, month) => sum + month.weight, 0);
    monthlyMetrics = months.map((month, index) => {
      const date = new Date(2026, index, 1);
      const share = month.weight / weightTotal;
      return {
        ...month,
        label: new Intl.DateTimeFormat(locale, { month: "short" }).format(date),
        name: new Intl.DateTimeFormat(locale, { month: "long" }).format(date),
        prospects: prospects * share,
        leads: leads * share,
        customers: customers * share,
      };
    });
  }
  monthlyBars.style.setProperty("--chart-month-count", monthlyMetrics.length);
  const axisMaximum = niceAxisMaximum(
    Math.max(
      ...monthlyMetrics.flatMap((month) => [
        month.prospects,
        month.leads,
        month.customers,
      ]),
    ),
  );

  chartYAxisLabels.forEach((label, index) => {
    const tickValue = axisMaximum * ((chartYAxisLabels.length - index - 1) / (chartYAxisLabels.length - 1));
    label.textContent = formatFiniteNumber(
      new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }),
      tickValue,
    );
  });

  const copy = translations[languageSelect.value] || translations.en;
  const series = [
    { key: "prospects", label: copy.prospects, className: "chart-bar--primary" },
    { key: "leads", label: copy.leads, className: "chart-bar--muted" },
    { key: "customers", label: copy.customers, className: "chart-bar--customers" },
  ];

  chartTooltip.hidden = true;
  monthlyBars.replaceChildren();
  monthlyMetrics.forEach((month) => {
    const monthElement = document.createElement("div");
    monthElement.className = "chart-month";

    const barGroup = document.createElement("div");
    barGroup.className = "chart-bar-group";

    series.forEach((metric) => {
      const value = month[metric.key];
      const bar = document.createElement("span");
      bar.className = `chart-bar ${metric.className}`;
      bar.tabIndex = 0;
      bar.style.setProperty(
        "--bar-height",
        `${axisMaximum === 0 ? 0 : (value / axisMaximum) * 100}%`,
      );
      if (value === 0) {
        bar.classList.add("is-empty");
      }

      const tooltipText = `${month.name}: ${metric.label} — ${formatFiniteNumber(numberFormatter, value)}`;
      bar.setAttribute("aria-label", tooltipText);
      bar.title = tooltipText;

      const showTooltip = () => {
        const plotRect = chartContainer.querySelector(".chart-plot").getBoundingClientRect();
        const barRect = bar.getBoundingClientRect();
        chartTooltip.innerHTML = "";
        const title = document.createElement("strong");
        title.textContent = month.name;
        chartTooltip.append(title, `${metric.label}: ${formatFiniteNumber(numberFormatter, value)}`);
        chartTooltip.hidden = false;
        chartTooltip.style.left = `${barRect.left - plotRect.left + barRect.width / 2}px`;
        chartTooltip.style.top = `${barRect.top - plotRect.top}px`;
      };
      bar.addEventListener("mouseenter", showTooltip);
      bar.addEventListener("focus", showTooltip);
      bar.addEventListener("mouseleave", () => { chartTooltip.hidden = true; });
      bar.addEventListener("blur", () => { chartTooltip.hidden = true; });

      barGroup.append(bar);
    });

    const monthLabel = document.createElement("span");
    monthLabel.className = "chart-month__label";
    monthLabel.textContent = month.label;

    monthElement.append(barGroup, monthLabel);
    monthlyBars.append(monthElement);
  });

  const summary = monthlyMetrics
    .map((month) =>
      `${month.name}: ${copy.prospects} ${formatFiniteNumber(numberFormatter, month.prospects)}, ` +
      `${copy.leads} ${formatFiniteNumber(numberFormatter, month.leads)}, ` +
      `${copy.customers} ${formatFiniteNumber(numberFormatter, month.customers)}`,
    )
    .join("; ");
  const chartLabel = languageSelect.value === "bg"
    ? `${dateRange ? "Разбивка на метриките за избрания период" : "Разбивка на метриките за шест месеца"}: ${summary}.`
    : languageSelect.value === "es"
      ? `${dateRange ? "Desglose de métricas del período seleccionado" : "Desglose de métricas de seis meses"}: ${summary}.`
      : languageSelect.value === "ja"
        ? `${dateRange ? "選択期間の指標内訳" : "6か月の指標内訳"}: ${summary}`
        : `${dateRange ? "Selected date range pipeline metrics breakdown" : "Six-month pipeline metrics breakdown"}: ${summary}.`;
  chartContainer.setAttribute("aria-label", chartLabel);
};

const updateDashboard = () => {
  applyLanguage();
  updateResponseOutputs();
  const { range: dateRange, error: dateError } = getSelectedDateRange();
  updateChartPeriodLabels(dateRange, dateError);

  const revenueText = totalRevenueInput.value.trim();
  const averageOrderValueText = averageOrderValueInput.value.trim();
  const totalRevenue = Number(revenueText);
  const averageOrderValue = Number(averageOrderValueText);
  const leadResponseRate = Number(meetingResponseRateInput.value);
  const prospectResponseRate = Number(emailResponseRateInput.value);
  const errors = [];

  const invalidRevenue =
    revenueText === "" || !Number.isFinite(totalRevenue) || totalRevenue < 0;
  const invalidAverageOrderValue =
    averageOrderValueText === "" ||
    !Number.isFinite(averageOrderValue) ||
    averageOrderValue <= 0;
  const invalidLeadResponseRate =
    !Number.isFinite(leadResponseRate) || leadResponseRate <= 0 || leadResponseRate > 100;
  const invalidProspectResponseRate =
    !Number.isFinite(prospectResponseRate) ||
    prospectResponseRate <= 0 ||
    prospectResponseRate > 100;

  setInvalid(totalRevenueInput, invalidRevenue);
  setInvalid(averageOrderValueInput, invalidAverageOrderValue);
  setInvalid(meetingResponseRateInput, invalidLeadResponseRate);
  setInvalid(emailResponseRateInput, invalidProspectResponseRate);
  setInvalid(startDateInput, Boolean(dateError));
  setInvalid(endDateInput, Boolean(dateError));

  if (invalidRevenue) {
    errors.push(languageSelect.value === "bg"
      ? "Общите приходи трябва да бъдат нула или положително число."
      : languageSelect.value === "es"
        ? "Los ingresos totales deben ser cero o un número positivo."
        : languageSelect.value === "ja"
          ? "総売上は0または正の数で入力してください。"
          : "Total revenue must be entered as zero or a positive number.");
  }
  if (invalidAverageOrderValue) {
    errors.push(languageSelect.value === "bg"
      ? "Средната стойност на поръчката трябва да бъде положително число."
      : languageSelect.value === "es"
        ? "El valor promedio del pedido debe ser un número positivo."
        : languageSelect.value === "ja"
          ? "平均注文額は正の数で入力してください。"
          : "Average order value must be a positive number.");
  }
  if (invalidLeadResponseRate || invalidProspectResponseRate) {
    errors.push(languageSelect.value === "bg"
      ? "Процентите на отговор трябва да са между 1% и 100%."
      : languageSelect.value === "es"
        ? "Las tasas de respuesta deben estar entre 1% y 100%."
        : languageSelect.value === "ja"
          ? "反応率は1%から100%の範囲で指定してください。"
          : "Response rates must be between 1% and 100%.");
  }
  if (dateError) {
    const copy = translations[languageSelect.value] || translations.en;
    errors.push(copy[dateError]);
  }

  const locale = getLocale();
  const currency = currencySelect.value;
  updateCurrencySymbols(locale, currency);
  const currencyFormatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });

  if (errors.length > 0) {
    calculatorError.textContent = errors.join(" ");
    calculatorError.hidden = false;
    clearResults();
    return;
  }

  // Divide revenue by average order value to estimate customers, rounding up any partial customer.
  const customers = Math.ceil(totalRevenue / averageOrderValue);
  // Scale customers by 100 / lead response rate to find the required leads, rounding up.
  const leads = Math.ceil((customers * 100) / leadResponseRate);
  // Scale leads by 100 / prospect response rate to find the required prospects, rounding up.
  const prospects = Math.ceil((leads * 100) / prospectResponseRate);

  if (![customers, leads, prospects].every(Number.isSafeInteger)) {
    calculatorError.textContent = languageSelect.value === "bg"
      ? "Тези стойности са твърде големи за точно изчисление."
      : languageSelect.value === "es"
        ? "Estos valores son demasiado grandes para calcularlos con precisión."
        : languageSelect.value === "ja"
          ? "これらの値は大きすぎるため正確に計算できません。"
          : "These values are too large to calculate accurately.";
    calculatorError.hidden = false;
    clearResults();
    return;
  }

  calculatorError.textContent = "";
  calculatorError.hidden = true;

  const numberFormatter = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  });
  setProgress(numberElements.prospects, prospects, prospects > 0 ? 100 : 0, numberFormatter);
  setProgress(
    numberElements.leads,
    leads,
    prospects > 0 ? (leads / prospects) * 100 : 0,
    numberFormatter,
  );
  setProgress(
    numberElements.customers,
    customers,
    leads > 0 ? (customers / leads) * 100 : 0,
    numberFormatter,
  );
  renderMonthlyBreakdown(prospects, leads, customers, numberFormatter, dateRange);
};

amountInputs.forEach((input) => {
  input.addEventListener("input", () => handleAmountInput(input));
  input.addEventListener("blur", () => restoreInvalidAmount(input));
});

[emailResponseRateInput, meetingResponseRateInput].forEach((input) => {
  input.addEventListener("input", updateDashboard);
});

[languageSelect, currencySelect].forEach((select) => {
  select.addEventListener("change", updateDashboard);
});

[startDateInput, endDateInput].forEach((input) => {
  input.addEventListener("input", updateDashboard);
  input.addEventListener("change", updateDashboard);
});

updateDashboard();

const initFinancialObjects = () => {
  const canvas = document.getElementById("financial-object-stage");
  if (!canvas) return;

  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
  });
  if (!gl) {
    canvas.hidden = true;
    return;
  }

  const vertexShaderSource = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec2 aTexCoord;
    uniform mat4 uMvp;
    uniform mat4 uModel;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    varying vec2 vTexCoord;

    void main() {
      vec4 worldPosition = uModel * vec4(aPosition, 1.0);
      vWorldPosition = worldPosition.xyz;
      vNormal = normalize(mat3(uModel) * aNormal);
      vTexCoord = aTexCoord;
      gl_Position = uMvp * vec4(aPosition, 1.0);
    }
  `;

  const fragmentShaderSource = `
    precision mediump float;
    uniform vec3 uColor;
    uniform vec3 uLightDirection;
    uniform sampler2D uTexture;
    uniform float uUseTexture;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    varying vec2 vTexCoord;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 light = normalize(uLightDirection);
      float diffuse = max(dot(normal, light), 0.0);
      float rim = pow(1.0 - max(dot(normal, normalize(vec3(0.0, 0.0, 1.0))), 0.0), 2.0);
      vec3 viewDirection = normalize(-vWorldPosition);
      vec3 halfDirection = normalize(light + viewDirection);
      float specular = pow(max(dot(normal, halfDirection), 0.0), 24.0);
      vec3 color = uColor * (0.38 + diffuse * 0.62) + rim * uColor * 0.32 + specular * 0.45;
      if (uUseTexture > 0.5) {
        vec4 symbol = texture2D(uTexture, vTexCoord);
        if (symbol.a < 0.05) discard;
        vec3 symbolColor = symbol.rgb * vec3(0.78, 0.96, 0.9) * (0.72 + diffuse * 0.28);
        gl_FragColor = vec4(symbolColor + specular * 0.35, symbol.a);
      } else {
        gl_FragColor = vec4(color, 0.96);
      }
    }
  `;

  const compileShader = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || "Unable to compile WebGL shader.");
    }
    return shader;
  };

  const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
  const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentShaderSource);
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "Unable to link WebGL program.");
  }

  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const positionLocation = gl.getAttribLocation(program, "aPosition");
  const normalLocation = gl.getAttribLocation(program, "aNormal");
  const texCoordLocation = gl.getAttribLocation(program, "aTexCoord");
  const mvpLocation = gl.getUniformLocation(program, "uMvp");
  const modelLocation = gl.getUniformLocation(program, "uModel");
  const colorLocation = gl.getUniformLocation(program, "uColor");
  const lightLocation = gl.getUniformLocation(program, "uLightDirection");
  const textureLocation = gl.getUniformLocation(program, "uTexture");
  const useTextureLocation = gl.getUniformLocation(program, "uUseTexture");

  const mat4Identity = () => [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    0, 0, 0, 1,
  ];

  const mat4Multiply = (a, b) => {
    const out = new Array(16).fill(0);
    for (let column = 0; column < 4; column += 1) {
      for (let row = 0; row < 4; row += 1) {
        out[column * 4 + row] =
          a[row] * b[column * 4] +
          a[4 + row] * b[column * 4 + 1] +
          a[8 + row] * b[column * 4 + 2] +
          a[12 + row] * b[column * 4 + 3];
      }
    }
    return out;
  };

  const mat4Perspective = (fieldOfView, aspect, near, far) => {
    const f = 1 / Math.tan(fieldOfView / 2);
    const range = 1 / (near - far);
    return [
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (near + far) * range, -1,
      0, 0, near * far * range * 2, 0,
    ];
  };

  const mat4Translate = (matrix, x, y, z) => mat4Multiply(matrix, [
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    x, y, z, 1,
  ]);

  const mat4Scale = (matrix, x, y, z) => mat4Multiply(matrix, [
    x, 0, 0, 0,
    0, y, 0, 0,
    0, 0, z, 0,
    0, 0, 0, 1,
  ]);

  const mat4RotateX = (matrix, angle) => {
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    return mat4Multiply(matrix, [
      1, 0, 0, 0,
      0, cosine, sine, 0,
      0, -sine, cosine, 0,
      0, 0, 0, 1,
    ]);
  };

  const mat4RotateY = (matrix, angle) => {
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    return mat4Multiply(matrix, [
      cosine, 0, -sine, 0,
      0, 1, 0, 0,
      sine, 0, cosine, 0,
      0, 0, 0, 1,
    ]);
  };

  const mat4RotateZ = (matrix, angle) => {
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    return mat4Multiply(matrix, [
      cosine, sine, 0, 0,
      -sine, cosine, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1,
    ]);
  };

  const createCoinBody = (segments = 40) => {
    const positions = [];
    const normals = [];
    const frontZ = 0.14;
    const backZ = -0.14;
    const pushTriangle = (vertices, normal) => {
      vertices.forEach((vertex) => {
        positions.push(...vertex);
        normals.push(...normal);
      });
    };

    for (let segment = 0; segment < segments; segment += 1) {
      const start = (segment / segments) * Math.PI * 2;
      const end = ((segment + 1) / segments) * Math.PI * 2;
      const frontStart = [Math.cos(start), Math.sin(start), frontZ];
      const frontEnd = [Math.cos(end), Math.sin(end), frontZ];
      const backStart = [Math.cos(start), Math.sin(start), backZ];
      const backEnd = [Math.cos(end), Math.sin(end), backZ];

      pushTriangle([[0, 0, frontZ], frontStart, frontEnd], [0, 0, 1]);
      pushTriangle([[0, 0, backZ], backEnd, backStart], [0, 0, -1]);

      const middle = (start + end) / 2;
      const sideNormal = [Math.cos(middle), Math.sin(middle), 0];
      pushTriangle([backStart, backEnd, frontEnd], sideNormal);
      pushTriangle([backStart, frontEnd, frontStart], sideNormal);
    }
    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      count: positions.length / 3,
    };
  };

  const uploadMesh = (mesh) => {
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);

    const normalBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.normals, gl.STATIC_DRAW);

    return { positionBuffer, normalBuffer, count: mesh.count };
  };

  const coinBody = uploadMesh(createCoinBody());

  const createSymbolPlane = (backface = false) => {
    const positions = backface
      ? [
          -0.94, -0.94, 0,
          -0.94, 0.94, 0,
          0.94, 0.94, 0,
          -0.94, -0.94, 0,
          0.94, 0.94, 0,
          0.94, -0.94, 0,
        ]
      : [
          -0.94, -0.94, 0,
          0.94, -0.94, 0,
          0.94, 0.94, 0,
          -0.94, -0.94, 0,
          0.94, 0.94, 0,
          -0.94, 0.94, 0,
        ];
    const normals = Array(6).fill([0, 0, backface ? -1 : 1]).flat();
    const texCoords = backface
      ? [
          0, 0,
          0, 1,
          1, 1,
          0, 0,
          1, 1,
          1, 0,
        ]
      : [
          0, 0,
          1, 0,
          1, 1,
          0, 0,
          1, 1,
          0, 1,
        ];
    const symbolPlane = uploadMesh({
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      count: positions.length / 3,
    });
    const texCoordBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, texCoordBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(texCoords), gl.STATIC_DRAW);
    symbolPlane.texCoordBuffer = texCoordBuffer;
    return symbolPlane;
  };

  const createSymbolTexture = (symbol) => {
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = 256;
    textureCanvas.height = 256;
    const context = textureCanvas.getContext("2d");
    context.clearRect(0, 0, 256, 256);
    context.fillStyle = "rgba(0, 0, 0, 0)";
    context.fillRect(0, 0, 256, 256);
    context.strokeStyle = "#FFFFFF";
    context.lineWidth = 9;
    context.beginPath();
    context.arc(128, 128, 112, 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = "#FFFFFF";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "800 132px Plus Jakarta Sans, Arial";
    context.fillText(symbol, 128, 132);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textureCanvas);
    return texture;
  };

  const frontSymbolPlane = createSymbolPlane();
  const backSymbolPlane = createSymbolPlane(true);
  const currencyTexture = createSymbolTexture("$");
  const percentageTexture = createSymbolTexture("%");
  const trendTexture = createSymbolTexture("↗");
  const randomSpinSpeed = (minimum, maximum) =>
    (Math.random() < 0.5 ? -1 : 1) * (minimum + Math.random() * (maximum - minimum));
  const coinMotions = Array.from({ length: 3 }, () => ({
    phaseX: (Math.random() - 0.5) * 0.3,
    phaseY: (Math.random() - 0.5) * 0.3,
    phaseZ: (Math.random() - 0.5) * 0.3,
    speedX: randomSpinSpeed(0.18, 0.42),
    speedY: randomSpinSpeed(0.35, 0.68),
    speedZ: randomSpinSpeed(0.15, 0.4),
    bobPhase: Math.random() * Math.PI * 2,
  }));

  const drawMesh = (mesh, model, color) => {
    gl.uniform1f(useTextureLocation, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.positionBuffer);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normalBuffer);
    gl.enableVertexAttribArray(normalLocation);
    gl.vertexAttribPointer(normalLocation, 3, gl.FLOAT, false, 0, 0);

    gl.uniformMatrix4fv(modelLocation, false, new Float32Array(model));
    gl.uniformMatrix4fv(mvpLocation, false, new Float32Array(mat4Multiply(projection, model)));
    gl.uniform3fv(colorLocation, new Float32Array(color));
    gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
  };

  const drawSymbol = (mesh, texture, model, color) => {
    gl.uniform1f(useTextureLocation, 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.positionBuffer);
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.normalBuffer);
    gl.enableVertexAttribArray(normalLocation);
    gl.vertexAttribPointer(normalLocation, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.texCoordBuffer);
    gl.enableVertexAttribArray(texCoordLocation);
    gl.vertexAttribPointer(texCoordLocation, 2, gl.FLOAT, false, 0, 0);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(textureLocation, 0);
    gl.uniformMatrix4fv(modelLocation, false, new Float32Array(model));
    gl.uniformMatrix4fv(mvpLocation, false, new Float32Array(mat4Multiply(projection, model)));
    gl.uniform3fv(colorLocation, new Float32Array(color));
    gl.drawArrays(gl.TRIANGLES, 0, mesh.count);
  };

  const drawFinancialCoin = (texture, model, color) => {
    drawMesh(coinBody, model, color);
    const frontModel = mat4Translate(model, 0, 0, 0.148);
    const backModel = mat4Translate(model, 0, 0, -0.148);
    drawSymbol(frontSymbolPlane, texture, frontModel, color);
    drawSymbol(backSymbolPlane, texture, backModel, color);
  };

  let projection = mat4Identity();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const resize = () => {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.floor(canvas.clientWidth * pixelRatio);
    const height = Math.floor(canvas.clientHeight * pixelRatio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    projection = mat4Perspective(
      Math.PI / 4,
      canvas.width / Math.max(canvas.height, 1),
      0.1,
      100,
    );
  };

  window.addEventListener("resize", resize);
  resize();
  gl.uniform3fv(lightLocation, new Float32Array([0.45, 0.8, 1.0]));

  const renderCoin = (texture, color, position, motion, time) => {
    let model = mat4Identity();
    model = mat4Translate(
      model,
      position,
      Math.sin(time * 0.7 + motion.bobPhase) * 0.08,
      -6.0,
    );
    model = mat4RotateX(model, motion.phaseX + time * motion.speedX);
    model = mat4RotateY(model, motion.phaseY + time * motion.speedY);
    model = mat4RotateZ(model, motion.phaseZ + time * motion.speedZ);
    model = mat4Scale(model, 0.68, 0.68, 0.68);
    drawFinancialCoin(texture, model, color);
  };

  const render = (timestamp = 0) => {
    resize();
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const time = reduceMotion ? 0.8 : timestamp * 0.001;
    renderCoin(currencyTexture, [0.32, 0.96, 0.72], -1.28, coinMotions[0], time);
    renderCoin(percentageTexture, [0.24, 0.78, 0.92], 0, coinMotions[1], time);
    renderCoin(trendTexture, [0.62, 0.55, 1.0], 1.28, coinMotions[2], time);

    if (!reduceMotion) {
      requestAnimationFrame(render);
    }
  };

  requestAnimationFrame(render);
};

initFinancialObjects();
