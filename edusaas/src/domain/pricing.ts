// Per-active-student slab pricing, set once in USD.
// Countries with pricing_mode 'fixed' (India, review F4) use a local price book instead of conversion.
// Every quote records the exchange rate it used so the invoice never changes mid-cycle.

export type Slab = { id: number; min_students: number; max_students: number | null; monthly_usd_cents: number | null; annual_usd_cents: number | null; custom: boolean };
export type CountryProfile = { country: string; currency: string; pricing_mode: 'convert' | 'fixed'; rounding_minor: number; tax_name: string | null; tax_rate_bp: number; rate_source: string };
export type CountryPrice = { slab_id: number; monthly_minor: number | null; annual_minor: number | null };
export type Rate = { per_usd: number; source: string };
export type Cycle = 'monthly' | 'annual';

export type Quote =
  | { status: 'ok'; currency: string; students: number; slabId: number; unitMinor: number; subtotalMinor: number; taxName: string | null; taxMinor: number; totalMinor: number; rate: number | null; rateSource: string | null; cycle: Cycle }
  | { status: 'custom'; slabId: number }       // 5,000+ students: priced by sales
  | { status: 'price_not_set'; slabId: number } // the Super Admin has not entered this price yet
  | { status: 'no_rate'; currency: string };

export function pickSlab(slabs: Slab[], students: number): Slab {
  const n = Math.max(1, Math.ceil(students));
  const slab = slabs.find((s) => n >= s.min_students && (s.max_students === null || n <= s.max_students));
  if (!slab) throw new Error(`No price slab covers ${n} students`);
  return slab;
}

const roundTo = (value: number, unit: number) => Math.round(value / unit) * unit;

export function quote(args: { slabs: Slab[]; country: CountryProfile; countryPrices: CountryPrice[]; rate: Rate | null; students: number; cycle: Cycle }): Quote {
  const { slabs, country, countryPrices, rate, cycle } = args;
  const students = Math.max(1, Math.ceil(args.students));
  const slab = pickSlab(slabs, students);
  if (slab.custom) return { status: 'custom', slabId: slab.id };

  let unitMinor: number;
  let subtotalMinor: number;
  let usedRate: number | null = null;
  let rateSource: string | null = null;

  if (country.pricing_mode === 'fixed') {
    const p = countryPrices.find((c) => c.slab_id === slab.id);
    const unit = p ? (cycle === 'monthly' ? p.monthly_minor : p.annual_minor) : null;
    if (unit === null || unit === undefined) return { status: 'price_not_set', slabId: slab.id };
    unitMinor = Number(unit);
    subtotalMinor = unitMinor * students; // local price book amounts are already clean
  } else {
    const usdCents = cycle === 'monthly' ? slab.monthly_usd_cents : slab.annual_usd_cents;
    if (usdCents === null) return { status: 'price_not_set', slabId: slab.id };
    if (country.currency === 'USD') {
      unitMinor = usdCents;
      usedRate = 1;
      rateSource = 'usd';
    } else {
      if (!rate) return { status: 'no_rate', currency: country.currency };
      unitMinor = usdCents * rate.per_usd; // both currencies use 2 minor digits
      usedRate = rate.per_usd;
      rateSource = rate.source;
    }
    subtotalMinor = roundTo(unitMinor * students, country.rounding_minor);
    unitMinor = Math.round(unitMinor);
  }

  const taxMinor = Math.round((subtotalMinor * country.tax_rate_bp) / 10_000);
  return {
    status: 'ok', currency: country.currency, students, slabId: slab.id, unitMinor, subtotalMinor,
    taxName: country.tax_name, taxMinor, totalMinor: subtotalMinor + taxMinor, rate: usedRate, rateSource, cycle,
  };
}

/** Review F2: bill on the average of the nightly active-student counts in the period (rounded up). */
export function billableStudents(nightlyCounts: number[]): number {
  if (!nightlyCounts.length) return 0;
  return Math.ceil(nightlyCounts.reduce((a, b) => a + b, 0) / nightlyCounts.length);
}
