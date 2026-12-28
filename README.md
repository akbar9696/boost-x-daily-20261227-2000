# Outpost Lanyard Sky

![make.fun $100 bounty](https://img.shields.io/badge/make.fun-%24100%20bounty-7c3aed)
![license MIT](https://img.shields.io/badge/license-MIT-green)
![node 22+](https://img.shields.io/badge/node-22%2B-339933)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261227-2000)
($100 pot, top 50 paid).

Four quote posts from one public X account answer four different
[@makefunai](https://x.com/makefunai) pool posts, each in its own words,
each carrying the play code, and each answered post liked by the same
account. `POSTS.json` names the four post addresses; `main.ts` (Node 22+,
standard library only) validates the list — at most four addresses, one
shared handle, no duplicates, never make.fun's own posts — and mirrors it
to `/output/POSTS.json` byte for byte on every run.

Run it with:

```sh
node main.ts
```
