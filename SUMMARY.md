# Summary — Sauvage at Home: One DIY Recipe

Brief (make.fun bounty page, fetched 2026-12-11): one short DIY recipe
recreating the scent from its public notes — Calabrian bergamot top; Sichuan
pepper, lavender, star anise heart; ambroxan, vanilla base — original
inspired-by formula, measurable proportions, mixing order, maceration,
dilution, safety notes (patch test, flammable alcohol, ventilation,
storage). Pairwise judge weighs note architecture, measurable proportions,
followable process and safety first; fidelity and workability over flourish.
Program harness: `node main.ts`, deterministic, writes `entry.txt` to
`MAKEFUN_OUTPUT_DIR` and stdout (sibling-entry contract; requirements page
confirms node22 grader, /output via MAKEFUN_OUTPUT_DIR).

## Candidates (10 concepts, scored /100)

Criteria: note fidelity 30, measurability/workability 25, safety 25,
process completeness (order/maceration/dilution) 10, honesty/originality 10.

| # | Concept | Score | Verdict |
|---|---------|-------|---------|
| 1 | Essential-oils only, drops, no ambroxan powder | 58 | No dry mineral base; drops unmeasurable |
| 2 | 100-part formula, ambroxan-heavy, no diffusion aids | 74 | Faithful but flat, poor projection |
| 3 | Oil (jojoba) roll-on instead of alcohol spray | 61 | Safe, but kills bergamot lift |
| 4 | Clone-style long ingredient list (30+ aromachemicals) | 66 | Unfollowable at home, counterfeit-adjacent |
| 5 | 10 g concentrate + 15% dilution, Hedione/Iso E lift, FCF bergamot, capped pepper/anise | 93 | **Champion** |
| 6 | Vanilla-forward gourmand version | 64 | Drifts from dry Sauvage profile |
| 7 | Pepper/anise-forward spicy version | 62 | Irritation risk, heart overpowers top |
| 8 | Budget version, fragrance oils instead of EOs | 55 | Unknown allergens, muddy notes |
| 9 | Solid perfume balm | 59 | Loses sparkling top entirely |
| 10 | 20% extrait, ambroxan 35% | 70 | Harsh, solubility and skin-load risk |

## Champion (93/100)

10.00 g concentrate weighed to 0.01 g: bergamot FCF 2.80, lavender 1.60,
Sichuan pepper 0.25, star anise 0.08, geranium 0.20, elemi 0.17, Hedione
0.70, Iso E Super 1.20, ambroxan 2.20, Virginia cedarwood 0.40, vetiver
0.15, vanillin 0.25. Solids dissolved in the liquid aromachemicals first,
bergamot last, 48 h concentrate rest, diluted 1.50 g + 8.50 g perfumer's
alcohol (15% w/w), 14-day maceration with blotter checks, one-variable
tuning table, and a safety block covering patch test, FCF/phototoxicity,
allergen and irritant caps, flammability, ventilation, storage, children/
pets, pregnancy/asthma caution, and an explicit not-Dior / no-counterfeit
line.

Why it wins pairwise: it is the only candidate that is simultaneously
architecture-true (every public note present in the right tier and ratio),
fully measurable (grams + % + a scalable dilution ratio), actually
blendable with buyable materials, and safety-first without being vague.
Local grade: 93/100 against the rubric above; all gates pass (see
BUILD_LOG.md).
