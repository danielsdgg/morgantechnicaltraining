// Intake: first Friday of the month that is not a public holiday. No December intake.
const SKIP_MONTHS = [11]; // 0 = January, so 11 = December

// Holidays on the same date every year (MM-DD)
const FIXED = ["01-01", "05-01", "06-01", "10-10", "10-20", "12-12", "12-25", "12-26"];
// One-off or moving holidays (YYYY-MM-DD). Add newly announced ones here.
// Good Fridays are listed; also add Idd holidays if one falls on an early-month Friday.
const EXTRA = ["2027-03-26", "2028-04-14", "2029-03-30"];

export function nextIntake(now: Date): Date {
  // Work in East Africa Time (UTC+3)
  const today = new Date(now.getTime() + 3 * 3600_000).toISOString().slice(0, 10);
  const year = Number(today.slice(0, 4));
  let month = Number(today.slice(5, 7)) - 1;

  for (; ; month++) {
    const day = new Date(Date.UTC(year, month, 1));
    if (SKIP_MONTHS.includes(day.getUTCMonth())) continue;
    day.setUTCDate(1 + ((5 - day.getUTCDay() + 7) % 7)); // first Friday
    let iso = day.toISOString().slice(0, 10);
    while (FIXED.includes(iso.slice(5)) || EXTRA.includes(iso)) {
      day.setUTCDate(day.getUTCDate() + 7);
      iso = day.toISOString().slice(0, 10);
    }
    if (iso >= today) return day;
  }
}
