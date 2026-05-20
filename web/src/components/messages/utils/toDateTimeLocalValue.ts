export const BRASILIA_TIMEZONE = "America/Sao_Paulo";

const dateTimeLocalPattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

function brasiliaDateTimeParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BRASILIA_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((entry) => entry.type === type)?.value ?? "00";

  return {
    year: part("year"),
    month: part("month"),
    day: part("day"),
    hour: part("hour"),
    minute: part("minute"),
  };
}

export function toDateTimeLocalValue(date: Date) {
  const { year, month, day, hour, minute } = brasiliaDateTimeParts(date);
  return `${year}-${month}-${day}T${hour}:${minute}`;
}

export function fromDateTimeLocalValue(value: string) {
  const match = dateTimeLocalPattern.exec(value.trim());
  if (!match) {
    return new Date(Number.NaN);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);

  let timestamp = Date.UTC(year, month - 1, day, hour + 3, minute);

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const guess = new Date(timestamp);
    const formatted = toDateTimeLocalValue(guess);

    if (formatted === value) {
      return guess;
    }

    const formattedMatch = dateTimeLocalPattern.exec(formatted);
    if (!formattedMatch) {
      break;
    }

    const formattedAsUtc = Date.UTC(
      Number(formattedMatch[1]),
      Number(formattedMatch[2]) - 1,
      Number(formattedMatch[3]),
      Number(formattedMatch[4]),
      Number(formattedMatch[5]),
    );
    const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute);
    timestamp += targetAsUtc - formattedAsUtc;
  }

  return new Date(timestamp);
}
