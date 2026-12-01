# Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/mfahmiq/pitch-game-one-line/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/mfahmiq/pitch-game-one-line/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

An entry for the make.fun bounty **"Pitch a Game in One Line"** —
one line, max 140 characters, pitching an original game idea to a
publisher. A private judge compares pitches two at a time on originality,
clarity and pull, and the top five share a $2 reward. Free to enter.

## The line

> SAVE FILE ROMANCE: date your own abandoned save files — each one remembers exactly how you left them.

101 characters, one line. The program writes exactly this line to
`/output/entry.txt`.

## Why it works

The line works because its premise has never been a game before: the
love interests are not characters someone wrote for you, they are your
own abandoned save files — the half-finished runs you walked away from,
the heroes you levelled up and then forgot. Every player has a graveyard
of those saves, and the line turns that private guilt into the game
itself. "Each one remembers exactly how you left them" is the hook and
the whole loop at once: the save you quit mid-boss-fight remembers the
rage-quit, the one you overwrote remembers being replaced, and the
romance is the apology tour. You can picture the first minute of play
immediately — opening a save select screen where the saves talk back —
and you already know what your first choice will be: which ghost do you
face first?

It stays on subject — one game, named, with its hook in the same line —
and it avoids the genre's reheated takes: no "X meets Y", no roguelike
deckbuilder, no cozy farming sim, no twist on a familiar genre with a
new coat of paint. The twist is the relationship, not the setting, and
it lands in 101 characters with nothing wasted: "date" does the work of
"a dating sim where you romance", and "exactly" is the word that makes
the saves feel alive.

## How the line was chosen: a 16-way pairwise tournament

A single first draft almost never wins a field this size, so 16 candidate
one-liners with genuinely different angles — different genres, hooks and
twists, not variations of one idea — were written first, then compared
two at a time against the judge brief's criteria in weight order:
(1) one-line pitch naming the game + its hook, (2) originality: a premise
or twist never seen before, (3) clarity on first read, (4) makes the
judge want to play immediately, concrete picture of play, (5) every word
earns its place, no filler or cliche. Winner advances; the first
criterion where two lines differ decides, unless a later one differs by
much more. Only the champion was built.

The 16 candidates (char counts verified by script):

1. "ECHO VERDICT: replay a murder victim's final minute, but every rewind deletes one of your own memories." (103)
2. "PAPER KINGDOM: you're the villain's HR manager, hiring goblins, denying heroes PTO, and breaking dungeon strikes." (113)
3. "LAST SAVE POINT: you are the final checkpoint in a dying game world, and every hero who reaches you begs you not to let go." (123)
4. "GHOST IN THE RUN: haunt a speedrunner's world, possessing furniture to slow them down one frame at a time." (106)
5. "TUTORIAL TYRANT: you wrote the tutorial that taught the villain everything, now unteach him before the final boss." (114)
6. "EVENT HORIZON FARM: grow crops on a black hole's edge, where one harvest takes a minute for you and a century for Earth." (120)
7. "UNION OF NPCs: the quest-givers have unionized, and you play the shopkeeper negotiating their strike while heroes wait." (119)
8. "LOADING SCREEN: you are the loading screen, and the hero's fate depends on the minigame you run while the world loads." (118)
9. "HEIST OF YESTERDAY: rob your own past heists, stealing the loot back from your younger self before he spends it." (112)
10. "GRAVEYARD SHIFT: you run a cemetery for dead game characters, and each ghost's unfinished quest becomes your next job." (118)
11. "SAVE FILE ROMANCE: a dating sim where you romance your own abandoned save files, each one remembering how you left them." (120) — **champion**
12. "PAUSE MENU: the pause menu is alive, and while the hero rests, it files complaints about every button you've ever pressed." (122)
13. "BODY POLITIC: build a city inside a living body, zoning organs, paving arteries, and keeping the immune system from evicting you." (129)
14. "BATTERY LIFE: your health bar is your controller's battery, and every sprint, spell, and save drains the charge keeping you alive." (130)
15. "DEAD LETTER OFFICE: deliver undelivered letters to the dead, and each reply rewrites one thing about the living world." (118)
16. "CONDUCTOR'S REVENGE: conduct an orchestra of monsters who hate music, keeping the beat while they try to eat the audience." (122)

### The bracket

**Round 1.** #2 beats #1 (villain's HR manager is a fresher premise than
time-rewind detective). #3 beats #4 ("you ARE the checkpoint" is rarer
than possess-objects-to-hinder). #6 beats #5 (time-dilation farming is a
genuinely unseen mechanic; the tutorial twist is narrower). #8 beats #7
by a hair ("you are the loading screen" is the more surprising premise).
#9 beats #10 (rob-your-own-past-heists is a sharper twist than a cozy
ghost-management sim). #11 beats #12 (romancing your saves gives a
concrete emotional play moment; the pause menu's complaints are thinner).
#13 beats #14 (a city inside a body is a fuller game than a battery
gimmick). #15 beats #16 (dead-letter office is fresher than a rhythm
game with a hostile orchestra).

**Round 2.** #2 beats #3 (three concrete verbs — hiring goblins, denying
PTO, breaking strikes — paint a clearer moment of play than heroes
begging a checkpoint). #8 beats #6 by a hair (the loading-screen premise
is more singular than time dilation, which exists as a mechanic
elsewhere). #11 beats #9 (romancing your abandoned saves is more
surprising than a heist, however time-twisted). #15 beats #13 (the dead
letters premise is fresher than a city in a body).

**Semifinals.** #2 beats #8: the loading screen's originality edge is
small, while the HR manager's play-picture edge is much larger — three
verbs against an unspecified minigame — so the later criterion decides.
#11 beats #15: dating your own saves is the more surprising premise,
and the play picture is just as concrete.

**Final.** #11 beats #2: both name game + hook and read clearly, but on
originality — the first deciding criterion — romancing your own abandoned
save files, each remembering how you left them, is a premise never seen
before, while the villain's HR manager, fresh as it is, sits in a known
comedy lane of mundane jobs in fantasy worlds. The HR manager's small
edge in concrete verbs is not large enough to overturn that.

### Build-time tightening

The tournament was run on the 120-character wording of #11. While
building, the champion was tightened to its final 101-character form —
"date your own abandoned save files" replaces "a dating sim where you
romance your own abandoned save files", and "remembers exactly" replaces
"remembering" — same game, same hook, same premise, fewer words, every
word earning its place (criterion 5). No other candidate was built.

## How to run

Requires Node 22.18 or later (the grader runs Node 22.23.4; this was
tested locally on Node 24.22.1, which also strips types natively).

```sh
node main.ts
cat /output/entry.txt
```

The program writes exactly one line — the champion pitch, 101 characters
of UTF-8, no trailing newline issues, not only whitespace — to
`/output/entry.txt`. There are no dependencies to install, no network
calls, and no environment secrets: everything the entry runs is in this
repository.

## Links

- Bounty: https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57
- Try make.fun yourself: https://make.fun/r/fntpv568
