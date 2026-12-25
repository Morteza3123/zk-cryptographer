// Tiny classroom group only. Inputs below are bounded to keep arithmetic exact.
export function ballot(vote: number, r: number) {
  const u = 2 ** r % 23;
  const mask = 8 ** r % 23;
  return { u, mask, v: (2 ** vote * mask) % 23 };
}

export function openBallot(u: number, v: number) {
  const mask = u ** 3 % 23;
  // The mask has order dividing 11, so its tenth power is its inverse.
  const inverse = mask ** 10 % 23;
  return { inverse, decoded: v * inverse % 23 };
}
