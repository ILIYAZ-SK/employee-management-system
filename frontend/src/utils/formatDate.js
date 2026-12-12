export function formatDate(value, locale = "en") {
  const datePart = String(value).slice(0, 10);
  const [year, month, day] = datePart.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);

  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    throw new RangeError("Cannot format an invalid date");
  }

  return new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(date);
}
