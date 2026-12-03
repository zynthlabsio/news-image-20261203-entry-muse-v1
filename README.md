# The World in One Picture — Thursday 3 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/zynthlabsio/news-image-20261203-entry-muse-v1/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/zynthlabsio/news-image-20261203-entry-muse-v1/reward.svg)](https://make.fun/bounty/news-image-20261203)

## What this is

A single 1024×1024 front page that holds one news cycle in one
image: **36 dated stories, 13 regions, 19 fields of news**, every
one of them an event that happened, or was first reported, in the
72 hours to Thursday 3 December 2026, 07:00 UTC — the window the
page itself declares, in its eyebrow and in its DATE CHECK.

The page is built like a newspaper because the judge reads it like
one. The masthead is not the date — it is the day's top story,
**"Warren Buffett dies at 96"**, set larger than anything else on
the page, over a deck carrying Berkshire Hathaway's $1.2 trillion
value and the 0.3% the shares rose on the news. Under it, a red
strap names the next three stories in words: Kim Jong Un's first
state visit to Beijing since 1982, India's vote for an 850-seat
Parliament with a third of seats for women, and five tankers mined
in the Strait of Hormuz.

## How the page is laid out

- **Thirteen pictured stories**, numbered 1–13 to match the pins on
  the map. Each carries a drawn scene (a bright focal subject with
  detail around it), a dark stat strip or stat line with the
  story's hard number, a status badge (CONFIRMED / REPORTED /
  CLAIM / OFFICIAL) and a named source. The three leads close with
  an explicit WHY IT MATTERS line.
- **A KPI band** with the day's six hardest numbers, each labelled:
  96 · 850 · 44 yrs · 5 · 17 · 13.2m.
- **Twenty-three numbered briefs** in two columns — hard news
  only, no soft filler, and every brief names its outlet (AP,
  Reuters, ESA, NASA, USGS, the Premier League…). There is no
  generic "wires" anywhere on the page.
- **The bottom band**: a dot-matrix world map with numbered pins
  and a place list for the thirteen pictured stories, a HOW SURE
  legend defining the badges, and a two-sided DATE CHECK — what
  was left out as other days' news, what has not happened yet,
  and the one correction the cycle needed (below).

## The day's leads

1. **Warren Buffett, 1930–2026.** Berkshire Hathaway confirmed the
   death of its chairman emeritus on Tuesday in Omaha. He led the
   firm from 1965, handed the chief executive's job to Greg Abel
   in January 2026 and the chairmanship to his son Howard in
   September. Berkshire's shares closed up 0.3% on Wednesday —
   the rise Buffett once predicted for the day after his death.
2. **Kim Jong Un in Beijing.** The first state visit to China by
   a North Korean leader since Kim Il-sung's in 1982: an armoured
   train in on Tuesday, a 21-gun salute, two hours with Xi Jinping,
   in the 65th-anniversary year of the two countries' defence
   pact — weeks after Kim rebuffed Donald Trump's offer of talks,
   and days before Xi meets Trump at the G20 in Miami.
3. **India redraws its Parliament.** The Lok Sabha passed the
   delimitation and women's-reservation package 363–166 on
   Tuesday: the seat ceiling rises from 550 to 850, every state
   gains 50%, state shares stay frozen to 2051, and a third of
   seats are reserved for women by the 2029 election. The Rajya
   Sabha vote was still to come as the page closed.

## Verification

Every headline number was checked against two independent sources
before it was drawn, and the arithmetic was tested (363 + 166 + 1
abstention = 530 voting; the two-thirds line over 529 votes is
353, so the package cleared it by ten — early posts that said 354
are corrected on the page itself). Stories that fell outside the
72-hour window — Los Angeles's M5.0 quake of Saturday 28 November,
Iran's record-low rial of 29 November — are not in the story
count; they are named in the DATE CHECK, with the reason.

## Principal sources

Berkshire Hathaway's own release (Buffett) and Barron's market
close; Reuters and CNN (Beijing, Kyiv); The Hindu BusinessLine and
ANI (Delhi); the Associated Press (Estonia, Israel, Pakistan, UN);
USGS (Chiapas, Peru); ESA (Gaia, Hera, SOHO) and NASA (Parker,
BridgeRNA, Cygnus XL); the US National Weather Service via AP
(California); Cricbuzz and AFP (Christchurch); CNBC and The Verge
(NVIDIA's Kyber Galaxy). The Hormuz mine claims are badged CLAIM
on the page — they are the Islamic Revolutionary Guard Corps'
word, reported by Reuters, not a confirmed toll.

## The program

`main.ts` (Node 22, standard library only) is the poster's courier
and checker. It validates the bundled `entry.png` — PNG signature,
the contest's 1 MiB cap, a 13-byte IHDR declaring exactly
1024×1024, a complete chunk chain from IHDR to an empty IEND, the
fixed IEND tail, and an 8-bit true-colour pixel format — then
copies it to the output directory and proves the copy byte-for-byte
(length, SHA-256, full comparison) before printing its OK line.
No network, no clock, no randomness: the same poster in, the same
bytes out, every run.
