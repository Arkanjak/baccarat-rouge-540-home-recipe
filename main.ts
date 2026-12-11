import * as fs from "node:fs";

const entry = `DIY inspired-by Baccarat Rouge 540 (original, not the commercial formula)
Top saffron+jasmine, heart amberwood+ambergris, base fir balsam, cedar, sugar cane, ambroxan, oakmoss.
Buy from a perfumery supplier: saffron/jasmine absolutes (or accords), amberwood, ambroxan, fir balsam, cedarwood, oakmoss, ethyl maltol (sugar-cane sweetness), perfumer's alcohol.
Concentrate, 100 drops total: ambroxan 30, amberwood 25, cedar 12, fir balsam 10, ethyl maltol 8 (pre-diluted 10%), jasmine 7, saffron 5, oakmoss 3. Add heaviest first, stir gently, rest 24h.
Dilute to 18%: 1.8ml concentrate + 8.2ml perfumer's alcohol = 10ml spray. Macerate dark and cool 2-4 weeks, shake daily in week 1.
Settled when harsh alcohol fades and the saffron-amber glow stays smooth 6+ hours on a strip/skin.
Use 2-3 sprays on pulse points, not rubbed in; store capped, dark, away from heat.
Safety: patch test 24h, never use unknown oils on skin, follow supplier/IFRA limits (esp. oakmoss/jasmine), stop if irritated.`;

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
