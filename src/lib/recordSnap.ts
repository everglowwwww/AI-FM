// A short deliberate flick advances one record. Beyond that, use the nearest
// center so a long swipe never skips past the record it landed on.
export function snapRecord(position: number, start: number) {
  const delta = position - start;
  return Math.abs(delta) >= .25 && Math.abs(delta) <= .5
    ? start + Math.sign(delta)
    : Math.round(position);
}
