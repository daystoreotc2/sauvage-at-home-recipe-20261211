// Sauvage at Home: One DIY Recipe — make.fun round 8 entry.
// Original inspired-by formula (not the commercial product, not for sale as Dior).
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `SAUVAGE-INSPIRED, AT HOME — one 10 g concentrate, then a 15% spray
An original home interpretation of the public notes only. Not Dior's formula;
never bottle, label or sell it as Sauvage.

YOU NEED: 0.01 g scale, amber glass bottles, glass pipettes, gloves, labels,
perfumer's alcohol (96% ethanol, denatured for perfume), blotter strips.

CONCENTRATE — weigh exactly (grams, % of concentrate)
Top:    bergamot FCF (bergapten-free) essential oil      2.80 g  (28.0%)
Heart:  lavender essential oil                           1.60 g  (16.0%)
        Sichuan pepper essential oil                     0.25 g  ( 2.5%)
        star anise essential oil                         0.08 g  ( 0.8%)
        geranium bourbon essential oil                   0.20 g  ( 2.0%)
        elemi essential oil                              0.17 g  ( 1.7%)
Lift:   Hedione                                          0.70 g  ( 7.0%)
        Iso E Super                                      1.20 g  (12.0%)
Base:   ambroxan (ambroxide) powder                      2.20 g  (22.0%)
        Virginia cedarwood essential oil                 0.40 g  ( 4.0%)
        vetiver essential oil                            0.15 g  ( 1.5%)
        vanillin powder                                  0.25 g  ( 2.5%)
        TOTAL                                           10.00 g (100%)

WHY THIS SHAPE: bergamot is the bright opening, pepper + a whisper of anise
give the spicy snap, lavender/geranium keep it clean rather than soapy, and
ambroxan over cedar/vetiver is the dry, mineral-woody trail; vanillin only
rounds the edges. Hedione and Iso E Super supply the airy diffusion a blend
of essential oils alone usually lacks.

MIX, IN THIS ORDER
1. Ventilate the room, gloves on, no flames or sparks nearby. Label the
   amber bottle with the date before you start.
2. Put the ambroxan and vanillin in the bottle. Add the Hedione and Iso E
   Super, cap, and swirl in a warm (not hot) water bath until the powders
   dissolve; never heat alcohol or oils over a flame.
3. Add cedarwood and vetiver, then lavender, geranium and elemi, then the
   pepper and star anise. Add the bergamot last so the freshest note spends
   the least time open to air. Cap between additions.
4. Rest the sealed concentrate 48 hours in the dark. Swirl once a day.

DILUTE TO 15% (eau de parfum strength, by weight)
5. Weigh 1.50 g concentrate + 8.50 g perfumer's alcohol into a clean amber
   spray bottle (10.00 g total, about 12 ml). For a bigger bottle keep the
   same ratio: 4.50 g + 25.50 g = 30.00 g.
6. Macerate sealed, cool and dark, 14 days. Shake gently daily for the
   first week, then leave it alone. Judge on a blotter at days 3, 7 and 14 —
   the pepper/anise bite softens and the ambroxan base arrives last, so do
   not "fix" it on day one.

TUNE THE NEXT BATCH (change one thing, write it down)
Too sharp: pepper 0.25 -> 0.15 g, star anise 0.08 -> 0.05 g, add the
difference to bergamot. Too sweet: vanillin 0.25 -> 0.12 g, add to ambroxan.
Too thin after 14 days: ambroxan 2.20 -> 2.50 g, take it from Iso E Super.

SAFETY — READ BEFORE SPRAYING
- Patch test first: one spray on the inner elbow, wait 24 hours. Stop if it
  burns, itches or reddens. Never on broken, freshly shaved or irritated
  skin, eyes, or mucous membranes; wash hands after blending.
- Bergamot must be FCF/bergapten-free; ordinary cold-pressed bergamot is
  phototoxic in sunlight. Even so, do not sunbathe over freshly sprayed skin.
- Essential oils are concentrated allergens (limonene, linalool, geraniol and
  others occur naturally here) and star anise/pepper oils irritate at high
  doses — that is why both stay under 3% of the concentrate (under 0.5% of
  the finished spray). Keep the finished spray at 15%; do not wear the neat
  concentrate.
- Alcohol and the finished spray are flammable: no candles, stoves or
  smoking while blending or spraying; let it dry before going near heat.
- Keep every bottle capped, labelled (name, date, 15%), upright, cool and
  dark, away from children and pets. Never ingest. Use within 12 months;
  discard it if it turns cloudy, sour, or starts irritating skin it did not
  irritate before. Two or three sprays is plenty — more is not closer.
- If pregnant, asthmatic, or on medication that reacts with fragrance,
  skip it or ask a clinician first.
- Personal use only. This approximates a scent family from public notes; it
  will not be identical to the commercial fragrance, and passing it off as
  the real product would be counterfeiting.
`;

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), recipe, "utf8");
process.stdout.write(recipe);
