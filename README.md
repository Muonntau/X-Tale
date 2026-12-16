# X Tale

A storybook atlas of the Earth. Fairy-tale and folk-tale characters stand on the lands of their stories and, in their own voices, report what people in that region are posting on X. Speech scrolls open across the map. A chronicle keeps the dispatches. A cast gallery introduces every correspondent.

It is a static site. The browser never sees an X API token. A scheduled Action fetches trends and commits `public/data/tales.json`. GitHub Pages publishes the build.

Play it at [https://muonntau.github.io/X-Tale/](https://muonntau.github.io/X-Tale/).

Vania Sazonov ([GitHub @Muonntau](https://github.com/Muonntau), [X @VaniaSazonov](https://x.com/VaniaSazonov)) made this as a sibling to [X-Mythic](https://github.com/Muonntau/X-Mythic).

## Run it

```bash
npm ci
npm run dev
```

`npm run build` typechecks and writes `dist/`. Vite's `base` is `./`, so the same build works at a domain root and at the GitHub Pages project URL. Preview with `npm run preview`.

## The atlas

Land is Natural Earth, via the `world-atlas` TopoJSON, drawn as watercolor washes with an ink coastline. Parchment, a compass rose, drifting ships, sea serpents, and clouds sit on the ocean. A day and night tint follows the real UTC clock. Scroll or pinch to zoom. Drag to pan. A press that moves fewer than 5 pixels is a click, not a pan, and clicks on the chrome never move the map.

| Action | Input |
| --- | --- |
| Pan | Drag (5px before it counts; 8px on touch) |
| Zoom | Wheel, pinch, + / − |
| Fit the world | Fit, or `0` |
| Open a story card | Click a character or their scroll |
| Read the rest of a card | Wheel, touch, or ↑ ↓ PageUp PageDown while the card, chronicle, or cast is open |
| Chronicle | Chronicle, or `C` |
| Cast | Cast, or `G` |
| Tour the speaking characters | Focus, or `F` |
| Music box | Music, or `M` (silent until you ask) |
| Reduce motion | Motion, or `N` |
| About | About, or `A` |
| Keep the open tale | `K` (saved in this browser) |
| Close panels | Esc |

Ask a character a question on their card and they answer in their own tale. Neighboring correspondents sometimes gossip in the same scroll. Spin a tale binds the day’s real trend names into one short story. Share copies a link to that dispatch.

Deep links: `#chronicle`, `#cast`, `#about`, `#tale/puss-in-boots`, `#place/japan`, `#dispatch/puss-in-boots/a%20trend`.

The characters are hand-drawn SVG. Each one blinks, bobs, and has a swaying cape, tail, hair, or prop. Sacred and restricted tellings are not used. Where a figure belongs to many peoples, the card says so.

## The cast

56 correspondents, 37 regions, every inhabited continent. The card names the tale, the culture, and a short summary of the real story.

| Character | Tradition | Region |
| --- | --- | --- |
| Little Red Riding Hood | Perrault, and the Grimms | France |
| Puss in Boots | Perrault | France |
| Cinderella | Perrault | France |
| Hansel and Gretel | Grimm | Germany |
| Rapunzel | Grimm | Germany |
| Rumpelstiltskin | Grimm | Germany |
| The Little Mermaid | Andersen | Denmark |
| The Ugly Duckling | Andersen | Denmark |
| Baba Yaga | Russian wonder tales | Russia |
| Koschei the Deathless | Russian wonder tales | Russia |
| Vasilisa the Beautiful | Afanasyev | Russia |
| The Firebird | Russian wonder tales | Russia |
| Snegurochka | Russian folk tale | Russia |
| Masha | Masha and the Bear | Russia |
| Jack | Jack and the Beanstalk | England |
| Goldilocks | The Three Bears | England |
| Finn McCool | Irish Fenian and giant tales | Ireland |
| The Children of Lir | Irish legend | Ireland |
| Pinocchio | Collodi | Italy |
| Ratón Pérez | Spanish tooth-mouse custom | Spain |
| Askeladden | Asbjørnsen and Moe | Norway |
| The Wawel Dragon | Kraków legend | Poland |
| Marushka | The Twelve Months | Czechia |
| The Fox of Aesop | Aesop’s fables | Greece |
| Momotarō | Japanese folk tale | Japan |
| Urashima Tarō | Japanese folk tale | Japan |
| Princess Kaguya | The Tale of the Bamboo Cutter | Japan |
| Heungbu | Heungbu and Nolbu | Korea |
| The Sun and the Moon | Korean folk tale | Korea |
| The Monkey King | Journey to the West | China |
| Ye Xian | Youyang Zazu | China |
| Scheherazade | One Thousand and One Nights | Persia |
| Aladdin | Hanna Diyab, via Galland | The Levant |
| Sinbad | One Thousand and One Nights | Mesopotamia |
| Nasreddin Hodja | Anatolian folk humor | Turkey |
| Tenali Rama | Vijayanagara court tales | India |
| Vikram and Betaal | Vetala Panchavimshati | India |
| The Panchatantra Monkey | The Monkey and the Crocodile | India |
| Juan Tamad | Tagalog folk tale | The Philippines |
| Malakas and Maganda | Tagalog folk telling | The Philippines |
| Sang Kancil | Malay and Indonesian folk tale | Indonesia |
| Sang Thong | Thai folk tale | Thailand |
| Anansi | Akan | Ghana |
| Ìjàpá | Yoruba | Nigeria |
| Sungura | East African hare tales | East Africa |
| Hlakanyana | Zulu folk tales | South Africa |
| Br’er Rabbit | African American folk tale | The American South |
| Paul Bunyan | American tall tale | The North Woods |
| Coyote | Published trickster figure, many Nations | The Southwest |
| Ti-Jean | Québec conte | Québec |
| La Llorona | Mexican legend | Mexico |
| Pedro Urdemales | Chilean and Latin American folk tale | Chile |
| Saci-Pererê | Brazilian folk tale | Brazil |
| Juan el Zorro | Argentine animal tales | Argentina |
| Tiddalik | Aboriginal Australian stories, several Countries | Australia |
| Māui | Aotearoa tellings of a Polynesian hero | Aotearoa |

Coyote, Tiddalik, Māui, and Malakas and Maganda are drawn without copying ceremonial designs. Their cards say what is being told, and what is not.

## How live trends work

The token stays on the server.

1. `scripts/fetch-trends.mjs` reads `X_BEARER_TOKEN` and calls `GET https://api.x.com/2/trends/by/woeid/{woeid}` with `max_trends=20` and `trend.fields=trend_name,tweet_count`. Regions come from `src/data/signals.json` and are fetched one at a time, with a short delay. A failure on one WOEID is recorded and the rest continue. If the token is missing, the script prints a skip line and exits 0.
2. For the top three trends in each region, it may call `GET /2/tweets/search/recent` with `query=<trend> -is:retweet lang:<lang>`, `max_results=10`, and `tweet.fields=public_metrics,lang`. That pass is off when `TALES_SAMPLES=0`, capped by `TALES_SEARCH_BUDGET` (default 24), and skipped on error. One or two short posts are kept. `tweet_count` and `lang` stay null when X omits them.
3. `.github/workflows/trends.yml` runs every 15 minutes and on `workflow_dispatch`. It commits `public/data/tales.json` only when the file changed. That push runs the Pages workflow.
4. The page loads `./data/tales.json` and polls it every three minutes. **LIVE · updated N min ago** means `generated_at` is under 30 minutes old and the file is not marked sample, seed, or snapshot. **SNAPSHOT** means the file is older than that window, or explicitly marked. A missing post count is shown as “post count unlisted.”

When a trend carries a real sample post, the character may quote a short excerpt, attribute it (“as one townsfolk wrote…”), and link the post. The trend name itself links to an x.com search.

### The seed

`public/data/tales.json` is a real pull from 2026-11-28T11:18:18Z: 30 regions, 598 trends, and two sample posts on each region’s top two non-numeric trends. `generated_at` is that timestamp, so the page says LIVE while the file is fresh and SNAPSHOT once it is older than 30 minutes. There is no invented trend data in the file.

A few correspondents (China, Norway, Poland, Czechia, Greece, Thailand, Persia, the Levant, Mesopotamia) have no row in that pull. They say the road is quiet instead of inventing a dispatch. Their WOEIDs remain in `src/data/signals.json`, so a later Action run can fill them.

### Add the token

In the repository settings, open **Secrets and variables → Actions** and create `X_BEARER_TOKEN` with an X API v2 bearer token that can read trends. Then set **Pages → Build and deployment → Source** to **GitHub Actions**. The first successful deploy of `main` publishes the site. Until the secret exists, the scheduled workflow stays green and the site keeps serving the committed file.

## Deploy

`.github/workflows/deploy.yml` builds on Node 20 with `npm ci` and `npm run build`, then publishes `dist/` with the GitHub Pages actions on every push to `main`.

## Credits

Coastline data is Natural Earth, public domain, redistributed by `world-atlas`. IM Fell English, Cinzel Decorative, and Cormorant Garamond are used under the SIL Open Font License. The drawings, the music-box phrase, and the voices are original to this repository. No X token is bundled in the client.
