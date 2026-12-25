# boost-x-daily-20261224-2000

[![Bounty Badge](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)
[![Rank Badge](https://make.fun/badge/boost-x-daily-20261224-2000/inesoslac/boost-x-daily-20261224-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)
[![Reward Badge](https://make.fun/badge/boost-x-daily-20261224-2000/inesoslac/boost-x-daily-20261224-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)

## Overview

This entry consists of the four quote posts listed in `POSTS.json`. The scoring for this bounty is based on the total engagement (reposts, quotes, and likes) these posts accumulate after being entered.

## Validation

Before copying `POSTS.json` to the output destination, `main.ts` performs the following validation checks:

- **JSON Format**: Ensures `POSTS.json` parses as a JSON object (not an array or scalar).
- **Posts Array**: Verifies that the `"posts"` property exists and is an array containing between 1 and 4 elements.
- **URL Format**: Checks that each post address matches the pattern `https://x.com/<handle>/status/<digits>`.
- **No Duplicates**: Ensures all post addresses within the array are unique and rejects duplicate addresses.

On validation failure, `main.ts` logs an error message and exits with code `1`. On success, it logs each validated post address, the total count, and the output destination, exiting with code `0`.

## How to Run

To run the validation and export program, use Node.js 22. You can specify the input and output directories using environment variables.

```bash
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts
```

- `MAKEFUN_BOT_DIR`: The directory containing the source `POSTS.json` (defaults to `/bot`).
- `MAKEFUN_OUTPUT_DIR`: The directory where the validated `POSTS.json` will be copied (defaults to `/output`).
