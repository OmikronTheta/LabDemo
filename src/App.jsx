import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, Activity, HeartPulse, FlaskConical, ShieldPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const labSections = [
  {
    key: 'bmp',
    title: 'Basic Metabolic Panel',
    subtitle: 'Electrolytes, kidney function, and glucose',
    icon: FlaskConical,
    labs: [
      { name: 'Sodium', unit: 'mmol/L', value: 139, previous: 137, min: 135, max: 145 },
      { name: 'Potassium', unit: 'mmol/L', value: 5.4, previous: 4.8, min: 3.5, max: 5.1 },
      { name: 'Chloride', unit: 'mmol/L', value: 102, previous: 104, min: 98, max: 107 },
      { name: 'CO2', unit: 'mmol/L', value: 24, previous: 23, min: 22, max: 29 },
      { name: 'BUN', unit: 'mg/dL', value: 18, previous: 16, min: 7, max: 20 },
      { name: 'Creatinine', unit: 'mg/dL', value: 0.92, previous: 0.88, min: 0.6, max: 1.3 },
      { name: 'Glucose', unit: 'mg/dL', value: 112, previous: 96, min: 70, max: 99 },
      { name: 'Calcium', unit: 'mg/dL', value: 9.4, previous: 9.1, min: 8.6, max: 10.2 },
    ],
  },
  {
    key: 'cbc',
    title: 'Complete Blood Count',
    subtitle: 'Cell counts and hematologic status',
    icon: ShieldPlus,
    labs: [
      { name: 'WBC', unit: 'x10³/uL', value: 6.8, previous: 7.2, min: 4.0, max: 11.0 },
      { name: 'RBC', unit: 'x10⁶/uL', value: 4.91, previous: 4.84, min: 4.2, max: 5.9 },
      { name: 'Hemoglobin', unit: 'g/dL', value: 13.1, previous: 13.8, min: 13.5, max: 17.5 },
      { name: 'Hematocrit', unit: '%', value: 41.6, previous: 42.4, min: 41, max: 53 },
      { name: 'Platelets', unit: 'x10³/uL', value: 286, previous: 301, min: 150, max: 450 },
      { name: 'MCV', unit: 'fL', value: 88, previous: 87, min: 80, max: 100 },
      { name: 'MCH', unit: 'pg', value: 29.4, previous: 29.9, min: 27, max: 33 },
      { name: 'RDW', unit: '%', value: 14.8, previous: 14.1, min: 11.5, max: 14.5 },
    ],
  },
  {
    key: 'thyroid',
    title: 'Thyroid Panel',
    subtitle: 'Thyroid regulatory and hormone markers',
    icon: Activity,
    labs: [
      { name: 'TSH', unit: 'uIU/mL', value: 6.22, previous: 4.98, min: 0.45, max: 4.5 },
      { name: 'Free T4', unit: 'ng/dL', value: 1.02, previous: 1.08, min: 0.82, max: 1.77 },
      { name: 'Free T3', unit: 'pg/mL', value: 3.2, previous: 3.0, min: 2.0, max: 4.4 },
      { name: 'TPO Antibody', unit: 'IU/mL', value: 12, previous: 10, min: 0, max: 34 },
    ],
  },
  {
    key: 'lipids',
    title: 'Lipid Panel',
    subtitle: 'Cardiovascular risk and cholesterol profile',
    icon: HeartPulse,
    labs: [
      { name: 'Total Cholesterol', unit: 'mg/dL', value: 224, previous: 210, min: 125, max: 200 },
      { name: 'Triglycerides', unit: 'mg/dL', value: 138, previous: 146, min: 0, max: 150 },
      { name: 'HDL', unit: 'mg/dL', value: 42, previous: 45, min: 40, max: 90 },
      { name: 'LDL', unit: 'mg/dL', value: 154, previous: 141, min: 0, max: 100 },
      { name: 'Non-HDL', unit: 'mg/dL', value: 182, previous: 165, min: 0, max: 130 },
      { name: 'Chol/HDL Ratio', unit: 'ratio', value: 5.3, previous: 4.9, min: 0, max: 5.0 },
    ],
  },
];

function formatValue(value) {
  return Number.isInteger(value)
    ? value.toString()
    : value.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

function getStatus(value, min, max) {
  if (value < min) return 'low';
  if (value > max) return 'high';
  return 'normal';
}

function getPosition(value, min, max) {
  const spread = max - min || 1;
  const paddedMin = min - spread * 0.35;
  const paddedMax = max + spread * 0.35;
  const pct = ((value - paddedMin) / (paddedMax - paddedMin)) * 100;
  return Math.max(0, Math.min(100, pct));
}

function LabRow({ lab }) {
  const status = getStatus(lab.value, lab.min, lab.max);
  const pos = getPosition(lab.value, lab.min, lab.max);
  const previousPos = getPosition(lab.previous, lab.min, lab.max);
  const inRangeLeft = 22;
  const inRangeWidth = 56;
  const delta = lab.value - lab.previous;
  const trendLabel =
    delta === 0 ? 'No change' : delta > 0 ? `Up ${formatValue(Math.abs(delta))}` : `Down ${formatValue(Math.abs(delta))}`;

  const statusStyles = {
    normal: {
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      marker: 'bg-emerald-600',
      label: 'Normal',
      accent: 'text-emerald-700',
    },
    high: {
      badge: 'bg-rose-50 text-rose-700 border-rose-200',
      marker: 'bg-rose-600',
      label: 'High',
      accent: 'text-rose-700',
    },
    low: {
      badge: 'bg-rose-50 text-rose-700 border-rose-200',
      marker: 'bg-rose-600',
      label: 'Low',
      accent: 'text-rose-700',
    },
  };

  const styles = statusStyles[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1.2fr_220px_1fr] lg:items-center"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900">{lab.name}</div>
            <div className="text-xs text-slate-500">
              Reference range: {formatValue(lab.min)}–{formatValue(lab.max)} {lab.unit}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 lg:justify-center">
        <div className="flex items-center gap-3">
          <div>
            <div className={`text-lg font-bold ${styles.accent}`}>{formatValue(lab.value)}</div>
            <div className="text-xs text-slate-500">Current • {lab.unit}</div>
          </div>
          <Badge className={`rounded-full px-2.5 py-1 ${styles.badge}`}>{styles.label}</Badge>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <span>
            Previous: <span className="font-semibold text-slate-900">{formatValue(lab.previous)}</span>
          </span>
          <span className="font-medium text-slate-700">{trendLabel}</span>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="relative h-3 w-full rounded-full bg-slate-100">
          <div
            className="absolute top-0 h-3 rounded-full bg-emerald-500/90"
            style={{ left: `${inRangeLeft}%`, width: `${inRangeWidth}%` }}
          />
          <div
            className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-400 bg-white shadow-sm"
            style={{ left: `${previousPos}%` }}
          />
          <div
            className={`absolute top-1/2 h-5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-sm ${styles.marker}`}
            style={{ left: `${pos}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-slate-500">
          <span>{formatValue(lab.min)}</span>
          <span>normal range</span>
          <span>{formatValue(lab.max)}</span>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full border-2 border-slate-400 bg-white" />
            <span>Previous</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className={`h-4 w-1.5 rounded-full ${styles.marker}`} />
            <span>Current</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SummaryStat({ label, value, subtext }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-slate-900">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{subtext}</div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState('');

  const filteredSections = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return labSections;

    return labSections
      .map((section) => ({
        ...section,
        labs: section.labs.filter((lab) => {
          const haystack = `${section.title} ${lab.name} ${lab.unit}`.toLowerCase();
          return haystack.includes(normalized);
        }),
      }))
      .filter((section) => section.labs.length > 0);
  }, [query]);

  const totalLabs = filteredSections.reduce((sum, section) => sum + section.labs.length, 0);
  const abnormalLabs = filteredSections.reduce(
    (sum, section) => sum + section.labs.filter((lab) => getStatus(lab.value, lab.min, lab.max) !== 'normal').length,
    0
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-7xl p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid gap-4 lg:grid-cols-[280px_1fr]"
        >
          <aside className="space-y-4">
            <Card className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
              <CardHeader className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                <CardDescription className="text-slate-300">Electronic Health Record</CardDescription>
                <CardTitle className="text-2xl">Lab Results</CardTitle>
                <div className="pt-2 text-sm text-slate-300">Patient: Jordan Mitchell</div>
                <div className="text-sm text-slate-300">MRN: 10492817</div>
                <div className="text-sm text-slate-300">Collected: Apr 7, 2026</div>
              </CardHeader>
              <CardContent className="space-y-3 p-4">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <Input
                    placeholder="Search labs"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="rounded-xl border-slate-200 pl-9"
                  />
                </div>
                <div className="grid gap-3">
                  <SummaryStat label="Panels" value={filteredSections.length} subtext="BMP, CBC, thyroid, lipids" />
                  <SummaryStat label="Results" value={totalLabs} subtext="Total reported analytes" />
                  <SummaryStat label="Abnormal" value={abnormalLabs} subtext="Highlighted in red" />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Legend</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-16 rounded-full bg-emerald-500" />
                  <span>Reference range</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-1.5 rounded-full bg-emerald-600" />
                  <span>Value within range</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-1.5 rounded-full bg-rose-600" />
                  <span>Value outside range</span>
                </div>
              </CardContent>
            </Card>
          </aside>

          <main className="space-y-5">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="rounded-3xl border border-slate-200 shadow-sm md:col-span-2">
                <CardHeader>
                  <CardDescription>Clinical snapshot</CardDescription>
                  <CardTitle className="text-xl">Current laboratory overview</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Normal</div>
                    <div className="mt-1 text-2xl font-semibold text-emerald-700">{totalLabs - abnormalLabs}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Out of range</div>
                    <div className="mt-1 text-2xl font-semibold text-rose-700">{abnormalLabs}</div>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <div className="text-xs uppercase tracking-wide text-slate-500">Status</div>
                    <div className="mt-1 text-base font-semibold text-slate-900">Requires review</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border border-slate-200 shadow-sm">
                <CardHeader>
                  <CardDescription>Ordering provider</CardDescription>
                  <CardTitle className="text-xl">Dr. Amelia Hart</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-600">
                  Internal Medicine
                  <br />
                  Follow-up recommended for elevated TSH and lipid markers.
                </CardContent>
              </Card>
            </div>

            {filteredSections.length === 0 ? (
              <Card className="rounded-3xl border border-slate-200 shadow-sm">
                <CardContent className="p-8 text-center text-slate-500">No matching labs found.</CardContent>
              </Card>
            ) : null}

            {filteredSections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.section
                  key={section.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Card className="rounded-3xl border border-slate-200 shadow-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-slate-100 p-2.5">
                          <Icon className="h-5 w-5 text-slate-700" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{section.title}</CardTitle>
                          <CardDescription>{section.subtitle}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {section.labs.map((lab) => (
                          <LabRow key={lab.name} lab={lab} />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.section>
              );
            })}
          </main>
        </motion.div>
      </div>
    </div>
  );
}
