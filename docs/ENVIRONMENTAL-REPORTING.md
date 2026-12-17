# Environmental impact reporting

The previous homepage displayed "tCO₂e avoided" figures with no data or method
behind them. They were removed. This document explains the replacement, which
stays hidden until real, approved data exists.

Code: `src/content/impact.ts` (data, factors, calculation, publishing gate) and
`src/components/blocks/ImpactMetric.tsx` (display).

## What Suntech needs to supply

For each reporting period (a quarter or a year works well):

| Field | Example | Notes |
|---|---|---|
| Period start / end | 2027-01-01 / 2027-03-31 | ISO dates |
| Material category | `desktop-cpus` | One of the WARM categories below |
| Net weight processed (kg) | 18 450 | From receiving or scale records |
| Source | "Scale tickets, Q1 2027" | So the figure can be traced |

Weights must come from Suntech's own receiving records. Do not estimate them.

## Calculation

Avoided emissions compare recycling with landfilling as the baseline, using the
US EPA Waste Reduction Model (WARM) version 16 (December 2023), Electronics
chapter, Exhibit 1-5. Factors are metric tonnes of CO₂e per **short ton**.

| WARM category (`impact.ts` key) | Recycling | Landfilling |
|---|---|---|
| Desktop CPUs (`desktop-cpus`) | -1.49 | 0.02 |
| Portable electronic devices (`portable-devices`) | -1.06 | 0.02 |
| Flat-panel displays (`flat-panel-displays`) | -0.99 | 0.02 |
| CRT displays (`crt-displays`) | -0.57 | 0.02 |
| Electronic peripherals (`peripherals`) | -0.36 | 0.02 |
| Hard-copy devices (`hard-copy-devices`) | -0.56 | 0.02 |
| Mixed electronics (`mixed-electronics`) | -0.90 | 0.02 |

For each record:

```
short tons = weight kg / 907.18474
avoided t CO2e = (landfilling factor - recycling factor) × short tons
```

Example: 10 000 kg of desktop CPUs = 11.02 short tons × (0.02 − (−1.49)) =
16.6 t CO₂e avoided (estimate).

Source: https://www.epa.gov/system/files/documents/2023-12/warm_electronics_v16_dec.pdf
Check for a newer WARM version before each annual update.

## Publishing gate

The block renders nothing unless all three conditions are met in `IMPACT_CONFIG`:

1. `IMPACT_RECORDS` contains at least one record;
2. `approvedBy` names the person at Suntech who approved the data and method;
3. `publish` is `true`.

Figures are labelled **Estimate** unless `verification` is filled in with the
independent party, date and reference of a verification. The methodology text
shown under the figure is in `IMPACT_METHODOLOGY` (English and Quebec French).

## Limits to state honestly

- WARM was built for US conditions. Results are indicative for Canada.
- The estimate covers material processed, not equipment collected.
- Do not add percentages, "zero landfill" or diversion rates unless they are
  calculated from Suntech's own downstream records.
