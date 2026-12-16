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
const emailResponseRateInput = requiredElement("email-response-rate");
const meetingResponseRateInput = requiredElement("meeting-response-rate");
const emailResponseOutput = requiredElement("email-response-output");
const meetingResponseOutput = requiredElement("meeting-response-output");
const calculatorError = requiredElement("calculator-error");
const amountInputs = [totalRevenueInput, averageOrderValueInput];
const monthlyBars = requiredElement("monthlyBars");
const chartContainer = document.querySelector(".chart-container");
const chartYAxisLabels = document.querySelectorAll(".chart-y-axis span");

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
    totalRevenue: "Total revenue",
    averageOrderValue: "Average order value",
    forecastReady: "Forecast ready to update",
    openAccountMenu: "Open account menu",
    forecast: "Forecast",
    campaignOverview: "Campaign overview",
    campaignTitle: "Q3 Growth Campaign",
    campaignSubtitle: "Your pipeline forecast, shaped around the numbers that matter.",
    newCampaign: "New campaign",
    campaignPerformance: "Campaign performance",
    sixMonthBreakdown: "6-month breakdown",
    lastSixMonths: "Last 6 months",
    revenue: "Revenue",
    fineTune: "Fine-tune your forecast",
    responseRates: "Response rates",
    emailResponse: "Email response rate",
    meetingConversion: "Meeting conversion rate",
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
    totalRevenue: "Общи приходи",
    averageOrderValue: "Средна стойност на поръчката",
    forecastReady: "Прогнозата е готова за актуализиране",
    openAccountMenu: "Отвори менюто на профила",
    forecast: "Прогноза",
    campaignOverview: "Преглед на кампанията",
    campaignTitle: "Кампания за растеж Q3",
    campaignSubtitle: "Прогнозата за вашия pipeline, базирана на най-важните числа.",
    newCampaign: "Нова кампания",
    campaignPerformance: "Представяне на кампанията",
    sixMonthBreakdown: "Разбивка за 6 месеца",
    lastSixMonths: "Последните 6 месеца",
    revenue: "Приходи",
    fineTune: "Настройте прогнозата си",
    responseRates: "Процент на отговор",
    emailResponse: "Процент отговор на имейл",
    meetingConversion: "Конверсия към среща",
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
    totalRevenue: "Ingresos totales",
    averageOrderValue: "Valor promedio del pedido",
    forecastReady: "Pronóstico listo para actualizar",
    openAccountMenu: "Abrir menú de la cuenta",
    forecast: "Pronóstico",
    campaignOverview: "Resumen de campaña",
    campaignTitle: "Campaña de crecimiento del Q3",
    campaignSubtitle: "Tu pronóstico de pipeline basado en las cifras que importan.",
    newCampaign: "Nueva campaña",
    campaignPerformance: "Rendimiento de campaña",
    sixMonthBreakdown: "Desglose de 6 meses",
    lastSixMonths: "Últimos 6 meses",
    revenue: "Ingresos",
    fineTune: "Ajusta tu pronóstico",
    responseRates: "Tasas de respuesta",
    emailResponse: "Tasa de respuesta por correo",
    meetingConversion: "Conversión a reuniones",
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
    totalRevenue: "総売上",
    averageOrderValue: "平均注文額",
    forecastReady: "予測を更新できます",
    openAccountMenu: "アカウントメニューを開く",
    forecast: "予測",
    campaignOverview: "キャンペーン概要",
    campaignTitle: "Q3成長キャンペーン",
    campaignSubtitle: "重要な数値に基づいたパイプライン予測です。",
    newCampaign: "新しいキャンペーン",
    campaignPerformance: "キャンペーンの実績",
    sixMonthBreakdown: "6か月の内訳",
    lastSixMonths: "過去6か月",
    revenue: "売上",
    fineTune: "予測を調整",
    responseRates: "反応率",
    emailResponse: "メール反応率",
    meetingConversion: "商談成立率",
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
    ".campaign-header__subtitle": "campaignSubtitle",
    ".button--primary": "newCampaign",
    ".breakdown-card .eyebrow": "campaignPerformance",
    "#breakdown-title": "sixMonthBreakdown",
    ".breakdown-card .button--secondary": "lastSixMonths",
    ".chart-legend > span": "revenue",
    ".response-card .eyebrow": "fineTune",
    "#response-title": "responseRates",
    'label[for="email-response-rate"]': "emailResponse",
    'label[for="meeting-response-rate"]': "meetingConversion",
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
      if (selector === ".chart-legend > span") {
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

const renderMonthlyBreakdown = (totalRevenue, currencyFormatter) => {
  const weightTotal = months.reduce((sum, month) => sum + month.weight, 0);
  const locale = getLocale();
  const monthlyRevenue = months.map((month, index) => {
    const date = new Date(2026, index, 1);
    return {
      ...month,
      label: new Intl.DateTimeFormat(locale, { month: "short" }).format(date),
      name: new Intl.DateTimeFormat(locale, { month: "long" }).format(date),
      revenue: totalRevenue * (month.weight / weightTotal),
    };
  });
  const axisMaximum = niceAxisMaximum(
    Math.max(...monthlyRevenue.map((month) => month.revenue)),
  );
  const compactCurrencyFormatter = new Intl.NumberFormat(getLocale(), {
    style: "currency",
    currency: currencySelect.value,
    notation: "compact",
    maximumFractionDigits: 1,
  });

  chartYAxisLabels.forEach((label, index) => {
    const tickValue = axisMaximum * ((chartYAxisLabels.length - index - 1) / (chartYAxisLabels.length - 1));
    label.textContent = formatCurrency(
      compactCurrencyFormatter,
      tickValue,
      currencySelect.value,
    );
  });

  monthlyBars.replaceChildren();
  monthlyRevenue.forEach((month) => {
    const monthElement = document.createElement("div");
    monthElement.className = "chart-month";

    const barGroup = document.createElement("div");
    barGroup.className = "chart-bar-group";

    const bar = document.createElement("span");
    bar.className = "chart-bar chart-bar--primary";
    bar.style.setProperty(
      "--bar-height",
      `${axisMaximum === 0 ? 0 : (month.revenue / axisMaximum) * 100}%`,
    );
    if (month.revenue === 0) {
      bar.classList.add("is-empty");
    }
    bar.title = `${month.name}: ${formatCurrency(
      currencyFormatter,
      month.revenue,
      currencySelect.value,
    )}`;
    barGroup.append(bar);

    const monthLabel = document.createElement("span");
    monthLabel.className = "chart-month__label";
    monthLabel.textContent = month.label;

    monthElement.append(barGroup, monthLabel);
    monthlyBars.append(monthElement);
  });

  const summary = monthlyRevenue
    .map(
      (month) =>
        `${month.name} ${formatCurrency(
          currencyFormatter,
          month.revenue,
          currencySelect.value,
        )}`,
    )
    .join(", ");
  const chartLabel = languageSelect.value === "bg"
    ? `Разбивка на приходите за шест месеца: ${summary}.`
    : languageSelect.value === "es"
      ? `Desglose de ingresos de seis meses: ${summary}.`
      : languageSelect.value === "ja"
        ? `6か月の売上内訳: ${summary}`
        : `Six-month revenue breakdown: ${summary}.`;
  chartContainer.setAttribute("aria-label", chartLabel);
};

const updateDashboard = () => {
  applyLanguage();
  updateResponseOutputs();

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
  renderMonthlyBreakdown(totalRevenue, currencyFormatter);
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

updateDashboard();
