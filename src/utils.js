export function formatMoney(n) {
  return Number(n).toFixed(2);
}

export function nextReminder(lease, from = new Date().toISOString().slice(0,10)) {
  const start = new Date(lease.start);
  const base = new Date(from);
  let due = new Date(start);
  while (due <= base) {
    due.setMonth(due.getMonth() + 1);
  }
  return due.toISOString().slice(0,10);
}
