# Anime Release Calendar

A weekly anime airing schedule with live countdowns and a personal watchlist.
Times are shown in your own timezone. Data comes from the [AniList](https://anilist.co) API.

## Features
- 7-day timetable, grouped by day and sorted by air time
- Countdown to the next episode (or the next one on your watchlist)
- Star shows to build a watchlist, saved in your browser
- Search by title
- Updates itself twice a day with GitHub Actions, no server needed

## Setup
1. Create a new repo and upload all files from this folder.
2. Go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Open the **Actions** tab, pick **Update schedule and deploy**, and click **Run workflow**.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

## How it works
`scripts/fetch.mjs` pulls the schedule into `data/schedule.json`. The workflow in
`.github/workflows/deploy.yml` runs it twice a day, commits the data and redeploys.
If the JSON is missing or stale, the page fetches live from AniList instead.

## Ideas to extend
- Add a season filter or genre tags
- Add `.ics` export so episodes land in Google Calendar
- Add a dark theme toggle
