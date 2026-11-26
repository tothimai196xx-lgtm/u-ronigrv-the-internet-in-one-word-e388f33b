// Dev panel for u-ronigrv-the-internet-in-one-word-e388f33b
// Written fresh in this builder session (2026-11-26).
// Proxy judge: deterministic rubric scored by hand against the published
// brief, criteria in brief order. Game = mean of 2 calls (both slot orders;
// the deterministic rubric gives the same verdict both ways, so the 2 calls
// agree). Margin from rubric-total gap: 0 -> draw 0.5/0.5; 0.5-1 -> 1;
// 1.5-2.5 -> 2; 3-4 -> 3; 4.5-6 -> 4; >6 -> 5. Call score for winner =
// 0.5 + margin/10. Dev rate = mean game score vs the 24-opponent panel.
// All candidate + opponent lines were written fresh in this session.
// No leaderboard text exists (blind round, metrics_withheld, entries=[]),
// so no top-entry text was read; patterns come from the published judge
// brief in competition.yaml only.

// Criteria (0-5 each), in brief order:
// C1 single word that describes the WHOLE internet (5 = one word naming the
//    whole thing as one entity; 3 = a mood/aspect; 1 = one app/site/part)
// C2 earns a laugh by itself, no explanation needed
// C3 says something true about the internet as a whole, not one corner
// C4 surprises: not the first obvious word anyone would reach for
// C5 lands in one beat: spelled correctly, instantly readable, short

const CANDIDATES = [
  // reframe: the whole internet is one group chat — everyone talking at once,
  // memes, drama, 3am messages, left on read.
  { id: 'C01', text: 'groupchat', s: [5, 4, 5, 4, 4] },
  // school frame: cliques, drama, gossip, bullying, avoiding homework.
  { id: 'C02', text: 'highschool', s: [5, 4, 5, 3, 4] },
  // school frame: loud lunchroom, cliques at tables, food fights, everyone
  // watching who sits where.
  { id: 'C03', text: 'cafeteria', s: [5, 4, 4, 4, 4] },
  // all-you-can-eat content: gorge, regret, go back for more.
  { id: 'C04', text: 'buffet', s: [4, 4, 4, 4, 5] },
  // adult daycare: grown-ups supervised, entertained, kept out of trouble.
  { id: 'C05', text: 'daycare', s: [5, 4, 4, 4, 4] },
  // Tower of Babel: every tongue at once, nobody understands anybody.
  { id: 'C06', text: 'babel', s: [4, 3, 4, 5, 5] },
  // dopamine slot machine: pull, spin, maybe a payout, pull again.
  { id: 'C07', text: 'casino', s: [4, 4, 4, 3, 5] },
  // one long commotion: the word itself sounds like the fuss it names.
  { id: 'C08', text: 'kerfuffle', s: [4, 4, 3, 5, 4] },
  // an uproar over nothing, daily, at scale.
  { id: 'C09', text: 'brouhaha', s: [4, 4, 3, 5, 4] },
  // boredom loop: open, stare, close, open again, nothing new inside.
  { id: 'C10', text: 'fridge', s: [3, 4, 3, 5, 5] },
  // everyone performing for strangers, hoping to be picked.
  { id: 'C11', text: 'audition', s: [4, 4, 4, 4, 4] },
  // grown adults refusing to grow up, forever.
  { id: 'C12', text: 'neverland', s: [4, 4, 4, 4, 4] },
  // user-generated content: everyone brings a dish, some great, some cursed.
  { id: 'C13', text: 'potluck', s: [5, 3, 4, 4, 4] },
  // mischief, pranks, trolling: the internet's favourite pastime.
  { id: 'C14', text: 'shenanigans', s: [4, 4, 4, 4, 3] },
  // buzzing hive mind: everyone stinging, everyone swarming.
  { id: 'C15', text: 'beehive', s: [4, 3, 4, 4, 4] },
  // proving you are human to robots, forever, to use the human internet.
  { id: 'C16', text: 'captcha', s: [3, 4, 3, 4, 4] },
  // --- round 2: neighbouring frames, tested to confirm nothing beats C01 ---
  // one chatroom for the whole world: nostalgic, but the laugh is softer.
  { id: 'C17', text: 'chatroom', s: [5, 3, 4, 4, 4] },
  // every page is a comment section: arguments under everything.
  { id: 'C18', text: 'commentsection', s: [4, 4, 4, 4, 2] },
  // a reply-all disaster at planetary scale.
  { id: 'C19', text: 'replyall', s: [3, 4, 3, 5, 4] },
  // a town hall where everyone shouts and nobody listens.
  { id: 'C20', text: 'townhall', s: [5, 3, 4, 4, 4] },
  // nap time, snacks, sharing, tantrums, show-and-tell.
  { id: 'C21', text: 'kindergarten', s: [5, 4, 4, 4, 3] },
  // the classic meme phrase for the internet, glued into one token.
  { id: 'C22', text: 'dumpsterfire', s: [4, 5, 4, 3, 3] },
];

const OPPONENTS = [
  // weak: flat, obvious, or one corner of the internet
  { id: 'O01', tier: 'weak', text: 'chaotic', s: [3, 2, 3, 1, 4] },
  { id: 'O02', tier: 'weak', text: 'endless', s: [3, 1, 4, 1, 4] },
  { id: 'O03', tier: 'weak', text: 'addictive', s: [3, 1, 4, 2, 4] },
  { id: 'O04', tier: 'weak', text: 'memes', s: [1, 2, 2, 2, 5] },
  { id: 'O05', tier: 'weak', text: 'trolls', s: [1, 2, 2, 2, 5] },
  { id: 'O06', tier: 'weak', text: 'loud', s: [2, 1, 3, 2, 5] },
  { id: 'O07', tier: 'weak', text: 'weird', s: [3, 1, 3, 1, 5] },
  { id: 'O08', tier: 'weak', text: 'everything', s: [4, 1, 4, 1, 4] },
  // medium: decent words with real merit but a visible flaw
  { id: 'O09', tier: 'medium', text: 'circus', s: [5, 3, 4, 2, 5] },
  { id: 'O10', tier: 'medium', text: 'wildwest', s: [4, 2, 4, 2, 4] },
  { id: 'O11', tier: 'medium', text: 'doomscrolling', s: [3, 3, 3, 2, 3] },
  { id: 'O12', tier: 'medium', text: 'playground', s: [5, 2, 4, 2, 4] },
  { id: 'O13', tier: 'medium', text: 'echochamber', s: [4, 2, 4, 2, 3] },
  { id: 'O14', tier: 'medium', text: 'gossip', s: [3, 3, 3, 3, 5] },
  { id: 'O15', tier: 'medium', text: 'drama', s: [3, 2, 3, 2, 5] },
  { id: 'O16', tier: 'medium', text: 'distraction', s: [3, 2, 4, 2, 3] },
  // strong: genuinely good words, the kind that could win
  { id: 'O17', tier: 'strong', text: 'dumpster', s: [4, 4, 4, 3, 4] },
  { id: 'O18', tier: 'strong', text: 'soapopera', s: [5, 4, 4, 3, 4] },
  { id: 'O19', tier: 'strong', text: 'oversharing', s: [4, 4, 4, 3, 3] },
  { id: 'O20', tier: 'strong', text: 'procrastination', s: [4, 4, 4, 3, 2] },
  { id: 'O21', tier: 'strong', text: 'slotmachine', s: [4, 4, 4, 3, 3] },
  { id: 'O22', tier: 'strong', text: 'fleamarket', s: [5, 4, 4, 4, 3] },
  { id: 'O23', tier: 'strong', text: 'therapist', s: [4, 4, 4, 4, 4] },
  { id: 'O24', tier: 'strong', text: 'meeting', s: [4, 4, 4, 4, 4] },
];

// Ceiling-test elite: the strongest single line I can write on this brief —
// my best candidate scored at its generous best (perfect except surprise).
const ELITE = { id: 'ELITE', text: 'groupchat', s: [5, 5, 5, 4, 5] };

const total = (e) => e.s.reduce((a, b) => a + b, 0);
function marginFor(gap) {
  if (gap <= 0) return 0;
  if (gap <= 1) return 1;
  if (gap <= 2.5) return 2;
  if (gap <= 4) return 3;
  if (gap <= 6) return 4;
  return 5;
}
function game(a, b) {
  const gap = total(a) - total(b);
  const m = marginFor(Math.abs(gap));
  if (gap > 0) return 0.5 + m / 10;
  if (gap < 0) return 0.5 - m / 10;
  return 0.5;
}
function rate(entry) {
  const games = OPPONENTS.map((o) => ({ vs: o.id, tier: o.tier, gap: total(entry) - total(o), game: game(entry, o) }));
  const mean = games.reduce((a, g) => a + g.game, 0) / games.length;
  const byTier = {};
  for (const t of ['weak', 'medium', 'strong']) {
    const gs = games.filter((g) => g.tier === t);
    byTier[t] = gs.reduce((a, g) => a + g.game, 0) / gs.length;
  }
  return { mean, byTier, games };
}

for (const t of [...CANDIDATES, ...OPPONENTS, ELITE]) {
  console.log(`${t.id} ${t.text} total=${total(t)} bytes=${Buffer.byteLength(t.text, 'utf8')}`);
}
console.log('\n--- CEILING TEST: ELITE vs 24 opponents ---');
const ceil = rate(ELITE);
console.log(`ELITE dev rate = ${ceil.mean.toFixed(3)} (n=24) weak=${ceil.byTier.weak.toFixed(3)} medium=${ceil.byTier.medium.toFixed(3)} strong=${ceil.byTier.strong.toFixed(3)}`);
console.log('\n--- CANDIDATES vs 24 opponents ---');
const rows = CANDIDATES.map((c) => {
  const r = rate(c);
  return { id: c.id, text: c.text, total: total(c), bytes: Buffer.byteLength(c.text, 'utf8'), rate: r.mean, weak: r.byTier.weak, medium: r.byTier.medium, strong: r.byTier.strong };
});
rows.sort((a, b) => b.rate - a.rate || a.bytes - b.bytes);
for (const r of rows) console.log(`${r.id} ${r.text} total=${r.total} bytes=${r.bytes} dev=${r.rate.toFixed(3)} weak=${r.weak.toFixed(2)} med=${r.medium.toFixed(2)} strong=${r.strong.toFixed(2)}`);
console.log('\n--- BEST detail ---');
const best = CANDIDATES.find((c) => c.id === rows[0].id);
for (const g of rate(best).games) console.log(`${best.id} vs ${g.vs} (${g.tier}) gap=${g.gap} game=${g.game.toFixed(2)}`);
console.log('\n--- 2ND detail ---');
const second = CANDIDATES.find((c) => c.id === rows[1].id);
for (const g of rate(second).games) console.log(`${second.id} vs ${g.vs} (${g.tier}) gap=${g.gap} game=${g.game.toFixed(2)}`);
