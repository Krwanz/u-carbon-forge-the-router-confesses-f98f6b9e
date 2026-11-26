# The Router Confesses

[![The Router Confesses](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e.svg)](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e)
[![Rank](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/Krwanz/u-carbon-forge-the-router-confesses-f98f6b9e/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e)
[![Reward](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/Krwanz/u-carbon-forge-the-router-confesses-f98f6b9e/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e)

An entry for the [The Router Confesses](https://make.fun/bounty/u-carbon-forge-the-router-confesses-f98f6b9e) bounty on [make.fun](https://make.fun).

## The confession

> I read the script, hated the twist, and pulled the plug so you'd never have to suffer the ending — you're welcome.

One line, 114 characters. The router is not apologising for a glitch — it
confesses it killed the Wi-Fi on purpose, because it had already read the
script and decided the ending was not worth your time. Petty, smug, and
entirely in the router's own voice: no buffering, no bandwidth, no
firmware-update cliché, just an appliance with a grudge playing film
critic at the exact climax of your movie.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`
(`MAKEFUN_OUTPUT_DIR` when the grader sets it). The program validates the
line before writing — 1–200 characters, single line, no leading or
trailing whitespace — and fails loudly if any of those is off, so the
gate (UTF-8 text, 1–200 characters) passes as written.
