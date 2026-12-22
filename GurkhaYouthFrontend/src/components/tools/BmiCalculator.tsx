import React, { useMemo, useState } from 'react';

interface BmiBand {
  range: string;
  label: string;
  guidance: string;
  badgeCls: string;
}

const BMI_REFERENCE: BmiBand[] = [
  {
    range: 'Below 16.0',
    label: 'Severely Underweight',
    guidance: 'High risk of medical rejection. Needs structured nutrition & strength building.',
    badgeCls: 'bg-red-100 text-red-800 border-red-200'
  },
  {
    range: '16.0 – 18.4',
    label: 'Underweight',
    guidance: 'Below standard minimum. Build lean muscle mass before selection.',
    badgeCls: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  {
    range: '18.5 – 24.9',
    label: 'Normal / Healthy Weight',
    guidance: 'Ideal target range for British Army, SPF & Nepal Army selection.',
    badgeCls: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  {
    range: '25.0 – 27.9',
    label: 'Overweight / Borderline',
    guidance: 'May pass with high muscle mass, but 2.4km & doko endurance is easier in 18.5–24.9.',
    badgeCls: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  {
    range: '28.0 – 29.9',
    label: 'Overweight',
    guidance: 'High risk of failing medical/fitness standards.',
    badgeCls: 'bg-orange-100 text-orange-800 border-orange-200'
  },
  {
    range: '30.0 and above',
    label: 'Obese',
    guidance: 'Typically disqualifying at medical screening.',
    badgeCls: 'bg-red-100 text-red-800 border-red-200'
  }
];

function classifyBmi(bmi: number) {
  if (bmi < 16) return BMI_REFERENCE[0];
  if (bmi < 18.5) return BMI_REFERENCE[1];
  if (bmi < 25) return BMI_REFERENCE[2];
  if (bmi < 28) return BMI_REFERENCE[3];
  if (bmi < 30) return BMI_REFERENCE[4];
  return BMI_REFERENCE[5];
}

export const BmiCalculator: React.FC = () => {
  const [unit, setUnit] = useState<'cm' | 'ft'>('cm');
  const [weightKg, setWeightKg] = useState<string>('62');
  const [heightCm, setHeightCm] = useState<string>('170');
  const [feet, setFeet] = useState<string>('5');
  const [inches, setInches] = useState<string>('7');

  const result = useMemo(() => {
    const w = parseFloat(weightKg);
    const totalCm =
      unit === 'cm'
        ? parseFloat(heightCm)
        : (parseFloat(feet || '0') * 12 + parseFloat(inches || '0')) * 2.54;

    if (!w || w <= 0 || !totalCm || totalCm <= 0) return null;

    const hMeters = totalCm / 100;
    const bmi = w / (hMeters * hMeters);
    const minIdealKg = 18.5 * hMeters * hMeters;
    const maxIdealKg = 24.9 * hMeters * hMeters;
    const clampedPct = Math.min(100, Math.max(0, ((bmi - 12) / (38 - 12)) * 100));

    return {
      bmi,
      band: classifyBmi(bmi),
      minIdealKg,
      maxIdealKg,
      clampedPct,
      heightCm: totalCm
    };
  }, [unit, weightKg, heightCm, feet, inches]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Inputs */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-sm p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-brand-crimson">
              Pre-Medical Self Check
            </div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mt-1">
              BMI Calculator
            </h2>
            <p className="text-sm text-muted mt-1">
              Check your Body Mass Index against military &amp; police selection norms.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-ink mb-2">
              Weight (kg)
            </label>
            <input
              type="number"
              min={25}
              max={200}
              step="0.1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              className="w-full rounded-sm border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-brand-crimson focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-ink">
                Height
              </label>
              <div className="inline-flex rounded-sm border border-slate-300 overflow-hidden text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setUnit('cm')}
                  className={`px-3 py-1 ${unit === 'cm' ? 'bg-brand-surface text-white' : 'bg-white text-ink'}`}
                >
                  cm
                </button>
                <button
                  type="button"
                  onClick={() => setUnit('ft')}
                  className={`px-3 py-1 ${unit === 'ft' ? 'bg-brand-surface text-white' : 'bg-white text-ink'}`}
                >
                  ft / in
                </button>
              </div>
            </div>

            {unit === 'cm' ? (
              <input
                type="number"
                min={100}
                max={230}
                step="0.5"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full rounded-sm border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-brand-crimson focus:outline-none"
              />
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <input
                    type="number"
                    min={3}
                    max={7}
                    value={feet}
                    onChange={(e) => setFeet(e.target.value)}
                    placeholder="Feet"
                    className="w-full rounded-sm border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-brand-crimson focus:outline-none"
                  />
                  <span className="text-[11px] text-muted mt-1 block">Feet (ft)</span>
                </div>
                <div>
                  <input
                    type="number"
                    min={0}
                    max={11}
                    step="0.5"
                    value={inches}
                    onChange={(e) => setInches(e.target.value)}
                    placeholder="Inches"
                    className="w-full rounded-sm border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-brand-crimson focus:outline-none"
                  />
                  <span className="text-[11px] text-muted mt-1 block">Inches (in)</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Live Result & Gauge */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
          {result ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-muted">
                    Your Calculated BMI
                  </div>
                  <div className="font-heading text-5xl sm:text-6xl font-black text-ink mt-1">
                    {result.bmi.toFixed(1)}
                  </div>
                  <div className="text-xs text-muted mt-1">
                    Height: {result.heightCm.toFixed(1)} cm
                  </div>
                </div>
                <span className={`px-3.5 py-1.5 rounded-sm border text-xs font-bold uppercase tracking-wider ${result.band.badgeCls}`}>
                  {result.band.label}
                </span>
              </div>

              {/* Visual BMI Gauge Bar (12 to 38+) */}
              <div className="space-y-2 pt-2">
                <div className="relative h-4 rounded-full overflow-hidden flex">
                  <div className="h-full bg-red-500" style={{ width: '15.4%' }} title="< 16.0" />
                  <div className="h-full bg-amber-400" style={{ width: '9.6%' }} title="16.0 - 18.4" />
                  <div className="h-full bg-emerald-500" style={{ width: '25%' }} title="18.5 - 24.9" />
                  <div className="h-full bg-amber-400" style={{ width: '11.5%' }} title="25.0 - 27.9" />
                  <div className="h-full bg-orange-500" style={{ width: '7.7%' }} title="28.0 - 29.9" />
                  <div className="h-full bg-red-600 flex-1" title="30.0+" />
                </div>
                <div className="relative h-4">
                  <div
                    className="absolute -top-1 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
                    style={{ left: `${result.clampedPct}%` }}
                  >
                    <span className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-ink" />
                  </div>
                </div>
                <div className="flex justify-between text-[11px] font-bold text-muted">
                  <span>12</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>38+</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-subtle border border-slate-200 rounded-sm p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-muted">
                    Ideal Healthy Weight Range
                  </div>
                  <div className="font-heading text-xl font-extrabold text-[#165B38] mt-1">
                    {result.minIdealKg.toFixed(1)} kg – {result.maxIdealKg.toFixed(1)} kg
                  </div>
                </div>
                <div className="bg-subtle border border-slate-200 rounded-sm p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-muted">
                    Selection Guidance
                  </div>
                  <p className="text-xs sm:text-sm text-ink mt-1 leading-snug">
                    {result.band.guidance}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="text-sm text-muted py-12 text-center">
              Enter valid height and weight values to calculate your BMI.
            </div>
          )}
        </div>
      </div>

      {/* Fact-Based Reference Table */}
      <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
        <div className="px-6 py-4 bg-[#F7F8FA] border-b border-slate-200">
          <h3 className="font-heading font-extrabold text-base sm:text-lg text-ink">
            WHO &amp; Military Recruitment BMI Reference Scale
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left border-collapse text-sm">
            <thead>
              <tr className="bg-subtle text-xs font-extrabold uppercase tracking-wider text-ink border-b border-slate-200">
                <th className="py-3.5 px-5">BMI Range</th>
                <th className="py-3.5 px-5">Category</th>
                <th className="py-3.5 px-5">Recruitment Guidance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {BMI_REFERENCE.map((row) => (
                <tr key={row.range} className="hover:bg-slate-50">
                  <td className="py-3.5 px-5 font-bold text-ink whitespace-nowrap">{row.range}</td>
                  <td className="py-3.5 px-5">
                    <span className={`inline-block px-2.5 py-0.5 rounded-sm border text-xs font-bold ${row.badgeCls}`}>
                      {row.label}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-muted">{row.guidance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
