/**
 * Given a total weight (kg) and a list of available carton sizes, find the combination
 * of cartons that covers the total using the FEWEST cartons possible (overpacking allowed
 * since a carton can't be split), tie-broken by lowest total cost.
 *
 * @param {number} totalKg
 * @param {{capacityKg: number, priceCents: number}[]} cartonSizes
 * @returns {{ cartonsUsed: {capacityKg: number, priceCents: number}[], totalCostCents: number }}
 */
export function calculateCartonPacking(totalKg, cartonSizes) {
  if (totalKg <= 0 || !cartonSizes || cartonSizes.length === 0) {
    return { cartonsUsed: [], totalCostCents: 0 };
  }

  const maxCap = Math.max(...cartonSizes.map((c) => c.capacityKg));
  const limit = totalKg + maxCap;

  const minCount = new Array(limit + 1).fill(Infinity);
  const minCost = new Array(limit + 1).fill(Infinity);
  const choice = new Array(limit + 1).fill(-1);
  minCount[0] = 0;
  minCost[0] = 0;

  for (let cap = 1; cap <= limit; cap++) {
    for (let idx = 0; idx < cartonSizes.length; idx++) {
      const carton = cartonSizes[idx];
      const prev = cap - carton.capacityKg;
      if (prev < 0) continue;
      if (minCount[prev] === Infinity) continue;

      const count = minCount[prev] + 1;
      const cost = minCost[prev] + carton.priceCents;

      if (count < minCount[cap] || (count === minCount[cap] && cost < minCost[cap])) {
        minCount[cap] = count;
        minCost[cap] = cost;
        choice[cap] = idx;
      }
    }
  }

  let bestCap = -1;
  for (let cap = totalKg; cap <= limit; cap++) {
    if (minCount[cap] === Infinity) continue;
    if (
      bestCap === -1 ||
      minCount[cap] < minCount[bestCap] ||
      (minCount[cap] === minCount[bestCap] && minCost[cap] < minCost[bestCap])
    ) {
      bestCap = cap;
    }
  }

  if (bestCap === -1) {
    return { cartonsUsed: [], totalCostCents: 0 };
  }

  const cartonsUsed = [];
  let cap = bestCap;
  while (cap > 0) {
    const idx = choice[cap];
    cartonsUsed.push(cartonSizes[idx]);
    cap -= cartonSizes[idx].capacityKg;
  }

  return { cartonsUsed, totalCostCents: minCost[bestCap] };
}
