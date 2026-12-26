export type NumericDomain = [number, number];

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function getFiniteValues(values: readonly number[]) {
  return values.filter(isFiniteNumber);
}

// Folded with reduce: spreading a long array into Math.min/Math.max throws a RangeError.
const minOf = (a: number, b: number) => Math.min(a, b);
const maxOf = (a: number, b: number) => Math.max(a, b);

export function getZeroBaselineDomain(values: readonly number[]): NumericDomain {
  const finiteValues = getFiniteValues(values);

  if (finiteValues.length === 0) {
    return [0, 1];
  }

  const min = finiteValues.reduce(minOf, 0);
  const max = finiteValues.reduce(maxOf, 0);

  return min === max ? [min - 1, max + 1] : [min, max];
}

export function getPositiveDomain(values: readonly number[]): NumericDomain {
  const max = getFiniteValues(values).reduce(maxOf, 0);

  return max === 0 ? [0, 1] : [0, max];
}

export function getPaddedDomain(values: readonly number[], paddingRatio = 0.08): NumericDomain {
  const finiteValues = getFiniteValues(values);

  if (finiteValues.length === 0) {
    return [0, 1];
  }

  const min = finiteValues.reduce(minOf, Infinity);
  const max = finiteValues.reduce(maxOf, -Infinity);

  if (min === max) {
    return [min - 1, max + 1];
  }

  const padding = (max - min) * Math.max(0, paddingRatio);

  return [min - padding, max + padding];
}
