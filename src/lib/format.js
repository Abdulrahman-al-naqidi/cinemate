const numberFmt = new Intl.NumberFormat("en-US");
const moneyFmt = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const makeNames = (type) => {
  try {
    return new Intl.DisplayNames(["en"], { type });
  } catch {
    return null;
  }
};

const languageNames = makeNames("language");
const regionNames = makeNames("region");

export function formatDate(value) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function formatYear(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.getUTCFullYear();
}

export function formatRuntime(minutes) {
  if (!Number.isFinite(minutes) || minutes <= 0) return null;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours ? `${hours}h` : null, rest ? `${rest}m` : null]
    .filter(Boolean)
    .join(" ");
}

export function formatMoney(value) {
  return Number.isFinite(value) && value > 0 ? moneyFmt.format(value) : null;
}

export function formatNumber(value) {
  return Number.isFinite(value) ? numberFmt.format(value) : null;
}

export function formatScore(value) {
  return Number.isFinite(value) ? value.toFixed(1) : null;
}

export function languageName(code) {
  if (!code) return null;
  const label = languageNames?.of(code);
  return label ? `${label} (${code.toUpperCase()})` : code.toUpperCase();
}

export function regionName(code) {
  if (!code) return null;
  return regionNames?.of(code) || code;
}
