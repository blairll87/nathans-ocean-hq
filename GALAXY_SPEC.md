# Nathan's Galaxy HQ — locked spec (checklist for the build)

Launch: Monday 2027-01-11 (first day back at school), switches on by itself. Hidden before then; preview with `galaxy.html?preview=1`.
Built from a copy of the ocean app so everything that carries over keeps working. Ocean app stays untouched until launch day.

## Story
- Intro: Director Chen of the Global Space Defense Agency (GSDA) calls Nathan, the best space warrior. Villain **Zorblax** released the **Galactic Sneezing Plague** on Earth (hats fly off from sneezing). Cure needs rare materials from space. Orcalus has a spacesuit; the ship is fueled.
- Each planet: short message from Director Chen. After Pluto the cure is ready but Zorblax escapes into deep space; Milky Way = the chase. Season 2 idea at spring break (ocean + space).
- First launch: Orcalus asks "Bring your Story Quest crew?" Nathan can bring his hero, sidekick and villain from Story Quest (villain replaces Zorblax if he brings it). If not, Zorblax stays. If he has not made characters yet, Zorblax is default and the offer is made again when he finishes those chapters.
- Story Quest (separate page, live, unlocks Dec 20) feeds a signal meter on the Mission Control card (4 worlds = 4 bars).

## Currencies
- ⭐ Stars: rewards shop, ship upgrades, rank (total stars). Ocean pets still eat for stars.
- ⚡ Fuel Cells: pay for travel.
- 🧪 Samples: alien pet food (1 sample per meal) and habitat pods (10 samples each).

## Earning rules
- Homework schedule (after-school schedule list) checked off as one thing: **10 stars**.
- Extra credit chores list: stars (keep as is).
- Daily space fact: **2 stars if new to him, 1 star if he already knew it**.
- Learning tasks give stars AND fuel: reading log (more for better Orcalus rating), Jiji sessions, Spanish workbook, vocab words he adds. Fuel: reading 2, Jiji 2 per session, Spanish workbook 1, vocab word 1.
- Mining: one daily "mine this planet" tap gives 3 samples (he splits them between the planet's 2 materials). Mining Drill adds +1 per level.
- Mini-game on each planet: pops up on arrival, playable only while he is on that planet (locks when he leaves). First play each day pays a random reward (stars OR samples OR fuel); later plays are for fun.
- REMOVED: morning routine, bedtime routine, daily challenge, old games (Vocab Flip, Trivia, Memory, Scramble), toy shop, badges, streaks, pet wash/play/tuck in. Pets: Feed only.

## Travel and planets (real order from the Sun; Earth is home)
Order and fuel cost: Moon 10, Mercury 20, Venus 25, Mars 30, Jupiter 35, Saturn 40, Uranus 45, Neptune 50, Pluto 55 (310 total). Then 5 Milky Way stops: Kuiper Belt, Orion Nebula, Crab Nebula, Eagle Nebula, Sagittarius A* black hole (simpler pets/materials).
Arriving gives: planet profile card, star map claim, first alien pet, its food, 2 sample types, mini-game. Second pet hatches after mining enough of both materials there.
Whole app shifts color theme per planet; starfield tint shifts too. Stars pulse gently.
Mystery planets: random chance mid-journey ("Unknown planet detected!"); Nathan names it and picks type, moons, mineral, plants, rain; gives 1 pet + 1 material from his answers; no mini-game.

| Planet | Materials | Pet 1 (food) | Pet 2 (food) |
|---|---|---|---|
| Moon | Moon Dust, Moon Rock | Dust Hopper (Dust Crumbs) | Far-Side Fox (Rock Candy) |
| Mercury | Polar Ice, Iron Ore | Crater Scuttler (Ice Chips) | Iron-Core Armadillo (Iron Filings) |
| Venus | Sulfur Crystals, Volcanic Glass | Cloud Floater (Sulfur Puffs) | Volcano Gecko (Glass Crunch) |
| Mars | Iron Dust, Dry Ice | Rust Burrower (Iron Dust) | Ice-Cap Hare (Dry Ice Pops) |
| Jupiter | Swirl Gas, Europa Ice | Storm Surfer (Gas Gumdrops) | Europa Eel (Ice Slush) |
| Saturn | Ring Ice, Titan Methane | Ring Skipper (Ring Ice) | Titan Tadpole (Methane Slurp) |
| Uranus | Slush Ice, Teal Gas | Sideways Sloth (Slush Cubes) | Methane Jelly (Teal Puffs) |
| Neptune | Frozen Methane, Diamond Dust | Gale Glider (Methane Flakes) | Sparkle Ray (Diamond Dust) |
| Pluto | Nitrogen Frost, Charon Rock | Heart Pup (Nitrogen Frost) | Charon Cub (Moon Frost) |

Every pet and material shows a short real-science "Why?" line (check facts against sources when writing).
Pets are drawn in code as SVG, same style as the ocean pets.

## Crew and ship
- Ocean pets (all of them) carry over with names, levels and birthdays. Orcalus in a spacesuit.
- **5 starting alien slots**; Habitat Pod = 10 samples each to add more.
- Upgrades (stars, 3 levels each): Warp Drive 150/250/350 (saves 5/10/15% travel fuel); Enhanced Scanner 100/175/250 (better mystery-planet odds); Mining Drill 120/200/300 (+1/+2/+3 samples per mine).
- Rank ladder (total stars, ocean thresholds carry over): Space Cadet, Pilot, Navigator, Lieutenant, Commander, Captain, Admiral, Galaxy Legend.

## Screens and carry-over
- 5 tabs: Home, Star Map, Crew, Mission Training (Reading | Vocab | Jiji), Ship.
- Home: Mission Control/briefing, travel bar, Orcalus transmission, Daily Space Fact, Daily Spanish Space Word, Jiji card, rank, homework schedule.
- Carries over unchanged: reading log + Orcalus AI feedback, dictionary/vocab, Jiji tracker, extra credit, rewards shop, stars and rank progress, all saved data, Parent Mode, weekly Friday email (updated for space), Story Quest link.
- Daily Spanish Space Word: new, one space word in Spanish per day, added to vocab.
- All tunable numbers live in one CONFIG block at the top of the script.

## Do not forget
- Ocean app and its data must not be changed or lost. Preview must never write to the real progress doc.
- Version string in meta, cache-bust script AND footer must match.
- Sync pattern for the ocean app stays; galaxy.html is a separate file.
