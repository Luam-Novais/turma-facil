export function formatDate(date: string) {
  const cleanDate = date.split(`T`)[0];
  const [year, month, day] = cleanDate.split(`-`);

  return `${day}/${month}/${year}`;
}
