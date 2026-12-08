# History of Dance: website plan for Claude Code

Dec 8, 2026 · @Marcin Tumidajski

## Verdict: build it with Claude Code

Build this site with Claude Code and give it this doc as its brief. Claude Design is optional, useful only if you want to try out a visual direction before any code exists.

Why Claude Code fits:

- **It grows class by class.** The plan below runs to 50 classes. That needs a project folder with one content file per dance, which Claude Code can read, extend and keep consistent across many sessions.
- **Videos need checking against live YouTube.** A small script in the project can test every video before each publish: does it still exist, and does its owner allow embedding?
- **It needs a real web address.** Embedded YouTube videos fail when a page is opened as a local file (see the technical plan). You already deploy the Polish app to GitHub Pages, so the same route works here.
- **You can come back to it.** Open the project weeks later, say "add class 14", and Claude Code reads this plan and the existing pages first.

Where Claude Design could help: ask it for two or three looks for the home page and one dance page, pick one, and hand the result to Claude Code. Skip it if you would rather shape the look in the browser as you go.

One limit to plan around: Claude cannot watch videos. It can find candidates from titles, channels and descriptions, and check that they embed. You do the watching and approve every clip, ideally with your daughter as the second judge.

## The idea

A tablet website of dance history classes that you lead together, made for a ballet and tap student aged 9 to 11. It starts where this morning started, with Polish dances, and spreads out across Europe, the wider world and five centuries.

### Goals

1. Show where each dance comes from, how it moves and what music drives it.
2. Teach that most dances exist in several versions (village, stage, theatre) and how to tell which one you are watching.
3. Tie the history to her own classes: ballet positions, character dance and tap.
4. Leave her able to recognise a dance by its rhythm and its signature steps.
5. Make each class last 20 to 30 minutes, so it fits a weekend morning.

### Hooks from her own dancing

- **Ballet:** the five positions she learns were set down at Louis XIV's court, and the French names come from there too.
- **Character dance:** the Royal Academy of Dance graded syllabus includes [character dance from Grade 1](https://www.royalacademyofdance.org/?p=107325), meaning theatrical versions of European national dances. If her school follows RAD, her own exam dances belong on this site.
- **Tap:** tap grew from Irish and English step and clog dancing meeting West African dance traditions in America. Several classes can end with "you can try this in tap shoes".
- **Polish:** Polish dance pages can carry a handful of Polish words with your own recorded pronunciation. That is a small bonus for the Polish home programme, not a language lesson.

### What a class is

A class is a guided sequence on the tablet, with you beside her:

1. **Start:** one question to think about ("Why would a king want everyone to walk in a line?").
2. **Story:** a short read, about three minutes.
3. **Watch:** two or three clips, each with a "look for" prompt and a start time.
4. **Try:** a step to copy, or a rhythm to tap on the screen.
5. **Finish:** three quick questions and a stamp in her dance passport.

You get a collapsible teacher notes panel on each page with deeper context, contested points and sources, so you can narrate the way you did with the polonez.

### Tone in one line

Speak to her the way a good museum guide speaks to a curious visitor: real names, real dates, real stories, no baby talk. The writing style guide below has the detail.

## The authenticity problem

YouTube search surfaces the most watched version of a dance, and that is usually a famous film, ballet or concert adaptation. The site turns this into its main lesson: every video is labelled with the version it shows, so she learns to ask "which polonez am I watching?"

### The soundtrack trap

The same pattern repeats across the whole subject. These are the cases to warn Claude Code about from the start.

| Dance | What a search mostly returns | What that actually is |
| --- | --- | --- |
| Polonez | Kilar's Polonez from Wajda's *Pan Tadeusz* (1999) | A film score; one polonez tune among hundreds |
| Trepak | Tchaikovsky's Trepak from *The Nutcracker* (1892) | A ballet character dance based on the folk dance |
| Cancan | Offenbach's Galop infernal from *Orpheus in the Underworld* (1858) | An operetta galop that later became the cancan tune |
| Csárdás | Monti's Csárdás, Brahms's Hungarian Dances | Concert pieces inspired by Hungarian music |
| Greek dance | Zorba's Dance (sirtaki) | A dance invented for the 1964 film *Zorba the Greek* |
| Irish dance | Riverdance (1994) | A stage show built on traditional step dance |
| Armenian dance | Khachaturian's Sabre Dance from *Gayane* | Ballet music |

### Three versions of every dance

The core model of the site. Each dance page groups its videos into up to three tiers, each with its own badge.

| Tier | What it is | How to recognise it | Polonez example |
| --- | --- | --- | --- |
| **Village** | The dance as people do it at weddings, festivals, proms and dance houses, plus archive field films | Mixed ages, musicians playing for dancers, everyday or local dress, nobody performing to a camera | A village band playing a polonez chodzony at a wedding |
| **Stage** | Folk ensembles arranging dances for an audience: Mazowsze (1948), Śląsk (1953), Moiseyev (1937) and others | Matching costumes, faster tempos, bigger jumps, choreographed formations | Mazowsze's polonez in noble costume |
| **Theatre** | Composers and choreographers borrowing a dance for concert, opera, ballet or film | Orchestra, ballet technique, a famous composer's name in the title | Kilar's Polonez; Ogiński's "Pożegnanie Ojczyzny" (1794); the polonez in Moniuszko's *Halka* |

All three tiers are legitimate, and the site never calls one "fake". Stage folklore is real art, but it is a 20th century creation. In the USSR and the Eastern Bloc these ensembles were also state cultural policy, which belongs in your teacher notes.

### Case study: trepak

Trepak (Russian трепак) and tropak (Ukrainian тропак) are names for a [brisk East Slavic folk dance in 2/4](https://en.wikipedia.org/wiki/Trepak), with deep squats and stamping, close in style to the hopak. Russian and Ukrainian researchers each claim it and compare it to dances from their own tradition. The page should say that plainly, and note that the Nutcracker labels its version "Russian Dance".

For the village and stage tiers, search in Ukrainian as well as Russian (the next section has the search terms). This is also the natural place to explain why the hopak is Ukrainian, a point often blurred when Western programmes file everything under "Russian dance".

### Case study: polonez

UNESCO added ["Polonaise, traditional Polish dance"](https://ich.unesco.org/en/RL/polonaise-traditional-polish-dance-01982) to its Representative List in December 2023. Its description puts the dance at proms, weddings, carnival balls and family celebrations, danced by all ages. That gives the polonez page a ready story: one dance, from noble ballrooms to the studniówka.

For footage beyond Kilar, the Narodowy Instytut Muzyki i Tańca runs [tance.edu.pl](https://tance.edu.pl/), with pages on the national dances and a teaching film, "Polonez w szkołach". Its content is copyright NIMiT, so link to it rather than copying it.

## Finding and vetting videos

Authentic footage turns up when you search in the dance's own language, name a real context (a wedding, a festival, a field recording) and start from institutions that document living practice.

### Search tactics

1. **Search in the native language and script.** English titles pull in the famous adaptation; native titles pull in the people who actually dance it.
2. **Add a context word.** Wedding, festival, village, archive or field recording, in the local language.
3. **Search by institution or ensemble,** then judge which tier the result belongs to.
4. **Read the description.** Good uploads name the place, the date and the performers. Missing all three is a warning sign.
5. **Watch the first 30 seconds for tier clues:** live musicians, mixed ages, an unstaged room or square.

| Dance | Try searching | Context words |
| --- | --- | --- |
| Polonez | polonez chodzony, polonez wiejski | wesele, studniówka, kapela |
| Oberek | oberek kapela, oberek wiejski | potańcówka, Dom Tańca |
| Podhale | taniec zbójnicki, krzesany, ozwodna | górale, festiwal Zakopane |
| Tropak or trepak | тропак (Ukrainian), трепак (Russian) | фольклор, ансамбль, експедиція |
| Hopak, kolomyika | гопак, коломийка, аркан | весілля (wedding), гуцули (Hutsuls) |
| Csárdás | csárdás, legényes, verbunk | táncház, néptánc archív |
| Flamenco | bulerías por fiesta, flamenco juerga | fiesta, peña |

Claude Code can draft a table like this for every new dance, in the right scripts, as part of each class's research brief.

### Where to look first

| Source | What it gives you | Tier |
| --- | --- | --- |
| [UNESCO intangible heritage lists](https://ich.unesco.org/en/RL/polonaise-traditional-polish-dance-01982) | A nomination film for every inscribed element, many also [published on YouTube](https://blog.uantwerpen.be/heritage-sciences/?p=924). Dance entries include the polonaise, flamenco, tango, Serbian kolo, Romanian căluș and Cuban rumba | Mostly village |
| [NHK and UNESCO heritage films](https://ich.unesco.org/en/nhk) | High definition films of inscribed traditions | Village |
| [tance.edu.pl](https://tance.edu.pl/) (NIMiT) | Polish national, traditional and historical dances, with lessons and a polonez teaching film | Village and teaching |
| Polish festivals: Festiwal Kapel i Śpiewaków Ludowych (Kazimierz Dolny); the highland folklore festival in Zakopane | Village bands and dancers, filmed by organisers and visitors | Village |
| [Hungarian Heritage House archives](https://hagyomanyokhaza.hu/en/archives) | Free online database of folk dance films, in English, Hungarian and Romanian | Village (archive) |
| [National Széchényi Library YouTube series](https://oszk.hu/en/print/4749) | A children's folk dance series illustrated with archive films from the Institute for Musicology | Village and teaching |
| [Vaughan Williams Memorial Library](https://www.efdss.org/about-us/what-we-do/library) (Cecil Sharp House, Camden) | England's national folk music and dance archive; free online collections; a place you can actually visit | Village (archive) |
| [Alan Lomax Choreometrics collection](https://blogs.loc.gov/folklife/2014/07/lomax-choreometrics-collection/) | Film clips of dance from cultures worldwide, gathered to compare movement styles | Village (archive), mostly for your own research |
| State folk ensembles: Mazowsze, Śląsk, Moiseyev, Virsky, Sukhishvili | Polished stage versions, usually on official channels | Stage |

Still to confirm for each source: whether its films are on YouTube and allow embedding. Some archives host video only on their own sites. For those, the page shows a thumbnail with an "open the archive" link instead of an embed.

### Vetting checklist for every clip

You fill this in once per video; Claude Code stores it in the dance's content file.

- [ ] Tier: village, stage or theatre
- [ ] Who is dancing, where and when (from the description or your judgement)
- [ ] The music: band, tune, recording or live
- [ ] Best section: start and end second
- [ ] One "look for" prompt ("Watch the leader's hand at 0:40")
- [ ] Nothing unsuitable in the clip or its title
- [ ] Uploader is the rights holder or an official account where possible
- [ ] Embedding passes the check script
- [ ] Date you approved it

## Site structure

The site has four ways in (Classes, Map, Timeline and Family tree), and all four lead to the same dance pages. Classes are the guided route; the other three let her wander and spot connections on her own.

&#91;embedded content: site map · four doors into the dance pages\]

Each dance is written once and reached from a class, the map, the timeline or the family tree; classes also feed the passport.

### Page types

| Page | What it does | Notes for the build |
| --- | --- | --- |
| Home | "Continue your class", the passport, and the four doors | One screen on the tablet, no scrolling |
| Class | Steps through start, story, watch, try, finish | Swipe or big "next" button; resumes where she stopped |
| Dance | Everything about one dance (template in the next section) | The core page type; about 80 of them eventually |
| Map | Illustrated world map with a Europe inset; a pin per dance | Tap a pin for a small card, then open the page |
| Timeline | Swipe from about 1400 to today; dances placed by first record; eras shaded | Horizontal scroll suits a tablet in landscape |
| Family tree | How dances descend from and borrow from each other | A drawn example is below |
| How do we know? | The sources historians use: dance manuals, paintings, notation, laws, letters | Teaches source literacy: how we know, and how sure we are |
| Glossary | Steps and terms (chassé, prysiadky, zapateado) with a still and a clip start time | Linked from every page where a term appears |
| Passport | Stamps for finished classes, grouped by country | See interactive features |
| Teacher area | Notes, sources and the video log | Hidden behind a long press or a simple PIN |

### The family tree idea

Dances travel, change social class and get borrowed, then come back changed. The family tree makes that visible. The cancan is the best first example, because it links the courtly world to the music hall: English country dances went to France, became the contredanse and the quadrille, and the quadrille gave rise to both the cancan and the American square dance.

&#91;embedded content: family tree example · from country dance to cancan\]

Solid arrows show a dance turning into another; the dashed arrow shows music borrowed later, which is exactly the soundtrack trap from earlier.

## The dance page template

Every dance page uses the same eleven sections in the same order, so she always knows where to find the steps, the music and the videos. A page should take about five minutes to read, plus the clips.

| # | Section | What it holds | Polonez example |
| --- | --- | --- | --- |
| 1 | Header | Name in the original language and script, a pronunciation button, region, era, family, and which tier badges have videos | Polonez · Poland · from the 16th century · village, stage, theatre |
| 2 | In one breath | Two or three sentences that a reader could repeat at dinner | A walking dance in 3/4 that opens balls, weddings and proms |
| 3 | Where and when | Mini map and its spot on the timeline | Pin on Poland; a bar from the 1500s to today |
| 4 | The story | Three to five short paragraphs and one "Did you know?" box | From village chodzony to royal courts to the studniówka |
| 5 | How it moves | Time signature, how to count it, and three to six key steps or figures in plain words, each with a clip start time | The gliding step with a dip on beat one; the leader (wodzirej) choosing figures |
| 6 | The music | The rhythm pattern with a play button, the instruments, and two or three tunes beyond the famous one | The polonaise rhythm; Ogiński, Moniuszko, a village band |
| 7 | Watch | Videos grouped by tier, each with a "look for" prompt and start time | Village, stage and theatre versions side by side |
| 8 | Clothes and objects | Costume and props, with public domain pictures | The kontusz sash and the karabela sabre |
| 9 | Relatives | Links up and down the family tree | Polonaise in Chopin; the polska in Sweden |
| 10 | Your turn | A step to copy, the rhythm game, three questions, the passport stamp | Lead the family round the room |
| 11 | For the grown up | Collapsed teacher notes: deeper context, contested points, sources | Partitions, the dance as national symbol, UNESCO 2023 |

### Rules for the template

- **Steps in plain words first,** then the technical name. "Step forward on a slightly bent knee, then rise" before any term.
- **Ballet and tap links only where true.** "You know this from ballet" must point to a real shared step or position.
- **Every claim that might be questioned gets a source** in the teacher notes. Contested origins say so in the main text, in one sentence.
- **Pictures come from Wikimedia Commons** where possible, with the credit and licence stored next to the image.

Worth checking before publishing the polonez page: whether the Swedish polska link is presented as a name link only. The name means "Polish", but the Swedish dance developed its own forms.

## Draft syllabus

Fifty classes in six terms, about a year at one class a week. Term 1 starts where this morning started; after that the terms can run in any order, and the map and timeline stay open for wandering.

### Term 1: Where it started, Poland and its neighbours

| # | Class | Dances | Hook |
| --- | --- | --- | --- |
| 1 | The walking dance that opens the ball | Polonez, chodzony | The wodzirej leads everyone; UNESCO listed it in 2023 |
| 2 | The dance that went to Paris | Mazur, mazurka | Chopin's mazurkas; the mazurkas in *Swan Lake* and *Coppélia* |
| 3 | Fast and slow | Krakowiak, kujawiak | Heel clicks in 2/4 against a swaying 3/4 |
| 4 | The spinning dance | Oberek | The fastest of the five national dances; count the turns |
| 5 | The mountains | Zbójnicki, krzesany, ozwodna | Dancing with axes; Szymanowski's ballet *Harnasie* |
| 6 | Ukraine | Hopak, kolomyika, arkan | Cossack leaps; the Hutsul men's dance round a fire |
| 7 | One dance, two names | Tropak, trepak, barynya | The folk dance versus the Nutcracker version |
| 8 | Hungary | Verbunkos, csárdás, legényes | A dance for recruiting soldiers; the táncház revival |

### Term 2: Kings, queens and ballrooms

| # | Class | Dances | Hook |
| --- | --- | --- | --- |
| 9 | Dance detectives | Sources | How we know: Arbeau's manual (1589), Bruegel's paintings, dance notation |
| 10 | The Middle Ages | Carole, estampie | Honest history: we know very little, and why |
| 11 | The Renaissance | Pavane, galliard, volta | Elizabeth I is said to have danced the volta |
| 12 | The Sun King invents ballet | Ballet de cour | Louis XIV danced the Sun aged 14 (1653); the five positions |
| 13 | The dance suite | Minuet, allemande, courante, sarabande, gigue | Each dance comes from a different country |
| 14 | Country dances | English country dance, contredanse | Playford's *English Dancing Master* (1651); Jane Austen's balls |
| 15 | The waltz scandal | Ländler, waltz | A village turning dance that shocked Vienna's ballrooms |
| 16 | Polka mania | Polka, quadrille, Lancers | The polka craze reached fashion: polka dots |

### Term 3: Ballet, tap and the stage

| # | Class | Dances | Hook |
| --- | --- | --- | --- |
| 17 | From quadrille to cancan | Quadrille, chahut, cancan | Paris dance halls; Offenbach; the Moulin Rouge (1889) |
| 18 | Romantic ballet | *La Sylphide*, *Giselle* | Marie Taglioni and the first famous dancing on pointe |
| 19 | Petipa's Russia | *Swan Lake*, *The Nutcracker* | The national dances in Act 3; the Trepak returns |
| 20 | The ballet that caused a riot | *The Rite of Spring* (1913) | The 1987 reconstruction: authenticity again |
| 21 | Where tap came from | Juba, Irish step, Lancashire clog | Master Juba (William Henry Lane) |
| 22 | The tap greats | Bill Robinson to Michelle Dorrance | The Nicholas Brothers in *Stormy Weather* (1943) |
| 23 | Modern dance rebels | Isadora Duncan, Martha Graham, Alvin Ailey | Dancing barefoot was a revolution |
| 24 | The musicals | Astaire and Rogers, *Singin' in the Rain*, *West Side Story* | Film dance and the tap she learns |

### Term 4: The 20th century dance floor

| # | Class | Dances | Hook |
| --- | --- | --- | --- |
| 25 | Ragtime | Turkey trot, foxtrot | Animal dances and the dance named after Harry Fox |
| 26 | The Charleston | Charleston | 1920s newsreels; its African American roots |
| 27 | Swing | Lindy Hop, jitterbug, jive | The Savoy Ballroom; *Hellzapoppin'* (1941) |
| 28 | Rock and roll | Jive, the twist | When parents worried about dancing again |
| 29 | Two tangos | Argentine tango, ballroom tango | Buenos Aires versus the competition floor |
| 30 | Strictly decoded | The ten competition dances | Where each one really comes from |
| 31 | Hip hop | Breaking, popping, locking | From the Bronx in the 1970s to the Paris Olympics in 2024 |
| 32 | Who gets the credit? | Viral and K-pop dances | Crediting the person who made the dance |

### Term 5: Around the world

| # | Class | Dances | Hook |
| --- | --- | --- | --- |
| 33 | India | Bharatanatyam, Kathak, bhangra | Hand gestures that tell stories; ankle bells as rhythm |
| 34 | Japan | Bon odori, Awa Odori, kabuki | Could come early: she liked the Japanese galleries at the British Museum |
| 35 | China and Korea | Lion dance, Korean fan dance, mask dance | Dancing inside a lion |
| 36 | Indonesia | Legong, kecak | Kecak took its present form in the 1930s |
| 37 | West Africa | Dance and drumming from Ghana and Guinea | The drummer and dancer talk to each other |
| 38 | Southern Africa | Gumboot dance, indlamu | Miners' boots as instruments, a cousin of tap |
| 39 | Turkey and the Middle East | Dabke, Mevlevi sema | Sema is a religious ceremony, not a show |
| 40 | North America | Powwow dances, Mexican folklórico | Fancy dance, jingle dress, hoop dance |
| 41 | Brazil and the Caribbean | Samba, capoeira, Cuban rumba, salsa | A martial art disguised as a dance |
| 42 | The Pacific | Hula, haka | Hula was discouraged by missionaries, then revived |

### Term 6: A grand tour of Europe

| # | Class | Dances | Hook |
| --- | --- | --- | --- |
| 43 | Ireland and Scotland | Sean-nós, step dance, Highland fling, ceilidh | Riverdance as the stage tier |
| 44 | England | Morris, rapper sword, maypole | A trip to Cecil Sharp House |
| 45 | Spain | Flamenco, jota, sardana | Hands, heels and castanets |
| 46 | Italy | Tarantella, pizzica | The spider bite legend |
| 47 | Greece and the Balkans | Syrtos, kolo, horo, hora | Counting in 7, and the truth about Zorba |
| 48 | Scandinavia and the Alps | Polska, halling, Schuhplattler | A Swedish dance named "Polish" |
| 49 | The Caucasus | Georgian dances, lezginka | Men dancing on their toes in soft boots |
| 50 | Your own dance history | Her choice | She researches one dance and teaches the family |

## Interactive features

Six features carry the engagement, and the strongest is the rhythm game, because it uses what she already does in tap class. Everything runs in the browser with no accounts, and progress stays on the tablet.

### 1. Tap the rhythm

The page plays a dance's rhythm with the Web Audio API and she taps along on a big pad. The screen shows the pattern as dots, marks hits and misses, and highlights the accented beat.

- **Patterns to build first:** waltz (strong 1, light 2 and 3), polonaise rhythm, mazurka (accent on beat 2 or 3), krakowiak (syncopated 2/4), habanera for tango, and a Balkan 7/8 split as 2+2+3.
- **"Find the accent" mode:** hear four bars, tap the beat that is stressed.
- **Speed slider** so she can start slowly.

### 2. Dance passport

A stamp for each finished class, on pages grouped by country, with the date. No points to lose. A backup code lets you move progress to another device. If anyone else at home joins in, add a simple profile picker.

### 3. Name that dance

A quiz that plays 10 seconds of a clip (using the video start and end times) or audio only, with four choices. Good as a review every few classes and as the finale of each term.

### 4. Say it properly

A pronunciation button on every native name. Record the Polish ones yourself. For other languages, use recordings from Wikimedia Commons where they exist, with the browser's speech voice as a last resort, since voices vary by device.

### 5. Step cards

One card per named step in the glossary: plain description, a still, a clip start time and a "you know this from ballet or tap" link where that is true.

### 6. Teacher notes

A collapsed panel on every page for you: context to narrate, contested points, sources and the vetting record for each clip.

### What to borrow from app gamification, and what to leave out

| Mechanic | Use it? | Why |
| --- | --- | --- |
| Immediate feedback on answers and taps | Yes | Fast, gentle feedback keeps practice low stakes |
| Visible progress (passport, class step bar) | Yes | Shows how far she has come |
| Collection (stamps by country) | Yes | Matches the travel theme without feeling like a game for little ones |
| Daily streaks | No | Classes are weekly and led by you; a broken streak would feel like a telling off |
| Hearts or lives | No | Punishing mistakes fights curiosity |
| XP and levels | Maybe later | Only if she asks for it; badge names could use real titles like "wodzirej" |

## Writing style guide

Write for a bright, curious reader of about ten who takes dance seriously. The test for every sentence: would a good museum guide say this to her face?

### Do

- **Use real names, places, dates and numbers.** "In 1653, aged 14, Louis XIV danced the part of the rising Sun" beats "kings loved dancing".
- **Use the real term, then explain it once.** "The volta (Italian for 'turn')" and after that just "the volta".
- **Let the facts be the fun.** Scandals, bans, odd props and surprising journeys are funny and memorable on their own.
- **Connect to her experience** when it is true: ballet positions, character dance, tap sounds.
- **Admit uncertainty.** "Nobody knows for sure" and "historians disagree" are good sentences.
- **Tell hard history truthfully at her level.** One clear sentence in the main text, with more in the teacher notes. This covers minstrelsy in tap's past, bans on dances by rulers and missionaries, and Soviet state ensembles.
- **Keep it short.** Paragraphs of two or three sentences; the story section under 250 words.

### Avoid

- Fake excitement ("Wow!", "super cool"), more than one exclamation mark per page, emoji in the text.
- Talking down ("Did you know dancing is fun?"), nicknames for the reader, and moral lessons tacked on at the end.
- Calling any version of a dance fake or wrong.
- Em dashes, and hyphens where a sentence can do without them. British spelling throughout.

### One example, two ways

*Updated 8 December 2026: the polonez's origin is told as "historians disagree" (see `research/01-polonez.md`, section 1).*

| Too young | About right |
| --- | --- |
| Wow! The polonaise is a super fancy dance that kings and queens loved! Let's learn all about it! | In 1999 a film needed a polonaise, and Wojciech Kilar wrote one so good that many Polish schools now dance to it at the studniówka. But the polonaise is centuries older than that tune, and historians still argue about whether it began in villages or at court. |

## Technical plan

A static Astro site, one Markdown file per dance and per class, deployed to GitHub Pages like the Polish app. No server, no database, no logins.

### Stack

| Part | Choice | Why |
| --- | --- | --- |
| Site generator | Astro with content collections | Content lives in Markdown you can edit yourself; a schema checks every file, so a missing field fails the build instead of breaking a page |
| Styling | Plain CSS with a few design tokens | Easy to read and change; no framework to learn |
| Video | A tap to load facade (the lite-youtube-embed pattern) using youtube-nocookie.com | Pages with many clips stay fast; nothing loads from YouTube until she taps |
| Rhythm game | Web Audio API | Precise timing in the browser, no audio files needed |
| Map | An SVG map drawn once from Natural Earth data (public domain) | Works offline, looks illustrated, no map tiles or keys |
| Pictures | Wikimedia Commons public domain works (Bruegel, Arbeau's woodcuts, Toulouse-Lautrec posters, Feuillet notation) | Free to use; credit stored with each image |
| App feel | PWA manifest and service worker | Add to the tablet's home screen; text and images cached, videos still need Wi-Fi |
| Hosting | GitHub Pages | Already part of your workflow |

### Content files

Each dance is one file in `src/content/dances/`. A trimmed example:

```yaml
---
slug: polonez
name: Polonez
native: { text: "polonez", lang: pl, audio: /audio/pl/polonez.mp3 }
region: [Poland]
coords: [52.0, 19.5]
era: { from: 1500, label: "from the 16th century" }
family: [polonaise, polska]
time_signature: "3/4"
rhythm: polonaise
videos:
  - id: 1SixzpoLk7M        # candidate only: from the UNESCO page thumbnail, unverified
    tier: stage              # to check: UNESCO credits Cracovia Danza Ballet
    title: "UNESCO nomination film"
    start: 0
    end: 0
    look_for: ""
    approved: null           # date you approved it
    last_checked: null       # filled by the check script
sources:
  - { title: "UNESCO: Polonaise, traditional Polish dance", url: "https://ich.unesco.org/en/RL/polonaise-traditional-polish-dance-01982" }
---
```

### Folder layout

```text
dance-history/
  CLAUDE.md               rules for Claude Code (see build phases)
  PLAN.md                 this doc, exported as Markdown
  src/content/dances/     one .md per dance
  src/content/classes/    one .md per class, listing its steps and dances
  src/components/         VideoCard, RhythmPad, Passport, MapPin, StepCard
  public/audio/           your Polish recordings and other pronunciations
  public/images/          Commons pictures, with credits in the content files
  scripts/check_videos.py checks every video ID before deploying
```

### YouTube gotchas

- **Error 153.** YouTube's embedded player now needs to know which site it sits on. A page that hides its address, or is opened as a local file, shows ["Error 153: Video player configuration error"](https://teamdynamix.umich.edu/TDClient/30/Portal/KB/PrintArticle?ID=14491). The fix is a referrer policy of `strict-origin-when-cross-origin`, or [no policy header at all](https://til.simonwillison.net/youtube/fixing-153-embed). Put `referrerpolicy="strict-origin-when-cross-origin"` on every iframe, never set a stricter policy, and always test from the live address.
- **Embedding turned off.** Some owners block embedding, and nothing on your side can override it. YouTube's oEmbed address answers ["Unauthorized" for those videos](https://forum.ghost.org/t/youtube-oembed-fails-on-one-video/21185), which makes a free, keyless check possible.
- **The check script.** `scripts/check_videos.py` reads every content file, asks oEmbed about each video ID, and reports "ok", "embedding blocked or private" or "gone". Run it before each deploy and once a month. Blocked videos fall back to a thumbnail with an "open in YouTube" button.
- **The end screen.** When a clip ends, YouTube suggests more videos. Use the `end` time and the IFrame API to stop the clip and show the site's own "next" card instead.
- **Clip times.** Use `start` and `end` to play only the relevant 30 to 90 seconds.

### Samsung tablet checklist

- Test in landscape and portrait, in Chrome and in Samsung Internet.
- Touch targets at least 48 px; nothing that depends on hover.
- Body text 18 px or larger, with generous line spacing.
- Swipe for the timeline and the class steps, with buttons as well.
- Keep pages light, since many Galaxy Tab A models are modest on power: lazy load images, no heavy libraries.
- Fullscreen video allowed, and the page remembers its place when she comes back from fullscreen.

## Safety and appropriateness

Every clip is approved by you before it goes live, and the site never sends her off into YouTube on its own. These rules go into CLAUDE.md so they apply to every new page.

### Videos

- **Human approval only.** Claude Code may propose clips but never marks one approved. The `approved` field is yours.
- **No drift into YouTube.** Clips stop at their `end` time and show the site's own card; titles and channel names are checked too.
- **Costume and context.** For cancan, tango, salsa, hula and modern music videos, choose footage with modest costumes and avoid cabaret or burlesque settings.
- **No private children.** Prefer official ensembles, institutions and festivals over home uploads of identifiable children, such as school recitals.
- **Recheck on a schedule.** The monthly check catches clips that vanish or change owner.

### Topics that need care

| Topic | Where it comes up | How to handle it |
| --- | --- | --- |
| Minstrelsy and blackface | Tap's history (class 21) | One honest sentence in the main text; detail and sources in teacher notes; no images of blackface |
| Bans and suppression | The waltz, hula, Polish dances under partition | Tell who banned what and why, without lingering |
| Soviet state ensembles | Moiseyev, Virsky, many stage tier clips | Teacher notes explain folk dance as state cultural policy |
| Russia and Ukraine | Hopak, tropak, trepak | Accurate labels: the hopak is Ukrainian; shared or disputed origins stated plainly |
| Sacred ceremonies | Sema, some Indigenous dances | Present them as worship, not entertainment; use only footage the community itself has published; leave out anything a community asks not to share |
| Appropriation and credit | Viral dances, "exotic" stage numbers | Credit creators and communities by name |

### Privacy

No accounts, no analytics, no cookies of your own. Embeds use youtube-nocookie.com. Passport progress stays on the tablet unless you export it.

## Build phases and working with Claude Code

Build one perfect page before building fifty. The polonez page and Class 1 are the golden example that every later page copies, so they get your and your daughter's full review before anything else is made.

### Phases

1. **Setup (one session).** Repo, Astro scaffold, GitHub Pages deploy, the video component and the check script. *Gate: one clip plays on the tablet from the live address.*
2. **Golden page (one or two sessions).** The polonez dance page and Class 1, complete with videos, rhythm pad and passport stamp. *Gate: she enjoys it and you are happy with the tone.*
3. **Term 1 (classes 2 to 8).** The rest of Poland and its neighbours, one class per session.
4. **Exploring tools.** Map, timeline, family tree, glossary and "How do we know?".
5. **Terms 2 and 3.** Courts, ballrooms, ballet and tap.
6. **Terms 4 to 6.** The 20th century and the world, in whatever order she asks for.
7. **Ongoing.** Monthly video check; new classes whenever a question comes up.

### The loop for each class

1. **Research brief.** Claude Code drafts the story, steps and music for each dance, with sources, plus native language search terms.
2. **Video candidates.** It proposes five to eight clips across the tiers and runs the check script on them.
3. **Your review.** You watch, keep two to four, set start and end times, write "look for" prompts and approve.
4. **Build.** Claude Code writes the page and class; you look at it on the tablet.
5. **Teach.** Run the class; note what landed and what dragged; adjust the next one.

### What goes in CLAUDE.md

```markdown
# History of Dance: rules for Claude Code

- Read PLAN.md before any new work. The dance page template and style guide there are binding.
- Audience: a ballet and tap student aged 9 to 11. Respectful, specific, never babyish.
- No em dashes. Avoid unneeded hyphens. British spelling.
- Every video has a tier (village, stage, theatre). Never mark a video approved; only Marcin does.
- Search for footage in the dance's own language and script, not only English.
- Warn when a candidate is a famous adaptation (Nutcracker, Kilar, Offenbach, Zorba, Riverdance).
- Every iframe: youtube-nocookie.com, referrerpolicy="strict-origin-when-cross-origin", start and end set.
- Run scripts/check_videos.py before every deploy and report anything not "ok".
- Contested origins: say so in one sentence in the main text; detail in teacher notes with sources.
- Pictures: Wikimedia Commons public domain or CC only; store credit and licence.
- Test every page at tablet sizes in landscape and portrait before calling it done.
```

### Kickoff prompt for the first session

```text
I want to build a history of dance website for my daughter, who does ballet and tap.
The full plan is in PLAN.md in this folder; read it first, then write CLAUDE.md from
the "What goes in CLAUDE.md" section. Then do Phase 1 only: scaffold an Astro site,
set up GitHub Pages deployment, build the VideoCard component and
scripts/check_videos.py, and make a test page with one embedded video so I can
check it plays on my Samsung tablet from the live address. Explain each step in
plain language as you go, because I am still learning. Stop when Phase 1's gate is met.
```

To get PLAN.md, export this doc as Markdown and save it in the project folder before the first session.

## Open decisions

Eight choices only you can make; the first three affect Phase 1, so settle them before the first Claude Code session.

- [ ] **Which tablet?** The Galaxy Tab model and main browser set the performance budget.
- [ ] **Public or unlisted?** GitHub Pages from a public repo is simplest. A private repo needs Netlify or Cloudflare Pages instead. Either way, a `noindex` tag keeps it out of search engines.
- [ ] **A name for the site.** Something she helps choose.
- [ ] **Which ballet syllabus** does her school follow (RAD, ISTD or another)? That decides which character dances get a "you learn this" link.
- [ ] **Order after Term 1.** Straight on to courts and ballrooms, or her own styles (ballet and tap) first?
- [ ] **Polish words on Polish pages,** with your recordings: yes or no?
- [ ] **One learner or more?** Decides whether the passport needs profiles.
- [ ] **Her own contributions.** A "my notes" box or drawings on each page would make it partly hers.

## Sources

Pages opened or checked while writing this plan:

- [UNESCO: Polonaise, traditional Polish dance](https://ich.unesco.org/en/RL/polonaise-traditional-polish-dance-01982)
- [Gov.pl: Polonaise inscribed on UNESCO's Representative List (5 December 2023)](https://www.gov.pl/web/diplomacy/polonaise-dance-inscribed-on-unescos-representative-list-of-the-intangible-cultural-heritage-of-humanity)
- [tance.edu.pl, Narodowy Instytut Muzyki i Tańca](https://tance.edu.pl/)
- [Wikipedia: Trepak](https://en.wikipedia.org/wiki/Trepak)
- [Royal Academy of Dance: exams and qualifications](https://www.royalacademyofdance.org/?p=107325)
- [Simon Willison: Error 153 on YouTube embeds](https://til.simonwillison.net/youtube/fixing-153-embed)
- [University of Michigan: Fixing YouTube Player Error 153](https://teamdynamix.umich.edu/TDClient/30/Portal/KB/PrintArticle?ID=14491)
- [Ghost forum: YouTube oEmbed and embedding disabled](https://forum.ghost.org/t/youtube-oembed-fails-on-one-video/21185)
- [University of Antwerp: UNESCO nomination videos on YouTube](https://blog.uantwerpen.be/heritage-sciences/?p=924)
- [UNESCO: NHK videos on intangible cultural heritage](https://ich.unesco.org/en/nhk)
- [Hungarian Heritage House: archives](https://hagyomanyokhaza.hu/en/archives)
- [National Széchényi Library: folk dance film series](https://oszk.hu/en/print/4749)
- [EFDSS: Vaughan Williams Memorial Library](https://www.efdss.org/about-us/what-we-do/library)
- [Library of Congress: Lomax Choreometrics collection](https://blogs.loc.gov/folklife/2014/07/lomax-choreometrics-collection/)
