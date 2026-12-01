export const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Reads ranges such as "December to April", including ones that wrap past New Year. */
export function isGoodMonth(bestTime: string, month: number) {
  const [from, to] = bestTime.split(" to ").map((name) => months.indexOf(name));
  return from <= to ? month >= from && month <= to : month >= from || month <= to;
}
