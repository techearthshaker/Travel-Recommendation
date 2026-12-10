# Revenue dashboard

Shows how much each page, partner and link position earns per click (EPC), so we know where to
put booking links and which guides to improve first. It also reports the
[booking position test](experiments.md).

**Status:** built, waiting for data. It needs the database ([setup/neon.md](setup/neon.md)) and
at least one approved affiliate account.

## How the numbers join up

1. Every partner link goes through `/go`, which adds a **sub-ID** such as
   `angkor-wat_book-1-above` (page, then position) to the partner link.
2. `/go` sends a beacon to `/api/click` (`api/click.js`), which writes one row to the `click`
   table. The sub-ID is rebuilt on the server, and only partners and offers listed in
   `go/config.json` are accepted.
3. Partners report bookings with that sub-ID. Each month we download the report and import it
   into the `commission` table.
4. The report matches clicks and bookings by partner and sub-ID.

| Metric     | Meaning                                                      |
| ---------- | ------------------------------------------------------------ |
| Clicks     | Partner clicks logged by `/api/click` in the period          |
| Bookings   | Bookings booked in the period, excluding cancelled ones      |
| Conversion | Bookings ÷ clicks                                            |
| Earnings   | Commission in USD, excluding cancelled bookings              |
| EPC        | Earnings ÷ clicks: the number to compare pages and positions |

Clicks are counted by click date and bookings by booking date, so a click on 31 January that books
on 2 February counts in different months. Over a month or more, this evens out.

## Importing a partner report

Partners' report formats differ. Export the commission or transactions report as CSV, then make
a copy with these columns (rename or delete columns in a spreadsheet):

| Column        | Example                   | Notes                                                  |
| ------------- | ------------------------- | ------------------------------------------------------ |
| `external_id` | `GYG-48213`               | The partner's booking or transaction ID                |
| `sub_id`      | `angkor-wat_book-1-above` | Often called "sub-ID", "campaign" or "click reference" |
| `booked_at`   | `2027-02-03`              | Booking date, as YYYY-MM-DD                            |
| `amount`      | `12.50`                   | Your commission, not the booking value                 |
| `currency`    | `USD`                     | Three-letter code                                      |
| `status`      | `approved`                | One of `pending`, `approved`, `paid`, `cancelled`      |

Then, with `DATABASE_URL` set (for example in a `.env` file):

```bash
npm run revenue -- import getyourguide gyg-2027-02.csv
```

- If a single line is wrong, nothing is imported and every bad line is listed.
- For a report in another currency, add `--rate`, the US dollars per unit on the payout date,
  e.g. `--rate 1.08` for euros.
- Importing the same report again is safe: a booking already imported takes the new status and
  amount. Re-import last month's report when bookings move from pending to approved or cancelled.

## Running the report

```bash
npm run revenue -- report --from 2027-02-01 --to 2027-02-28
```

Without dates it covers the last 30 days. It writes an HTML page to `reports/`, which is
git-ignored and never published (`reports/` is not in the public allow-list). Open it in a
browser.

The report has:

- totals: clicks, bookings, conversion, earnings and EPC
- EPC by page, by partner and by position
- the booking position test: EPC for the "above" and "below" variants
- bookings whose sub-ID matches no click, which points to a broken link or a booking made before
  click logging was switched on

## Reading it

- Compare EPC, not earnings: a page with many clicks will always earn more in total.
- Below about 100 clicks, an EPC is mostly noise. Wait for more data before moving links around.
- For the position test, follow the sample size and stopping rule in
  [experiments.md](experiments.md), not the first week's numbers.
- PRD targets: click-out rate of 3% or more in Phase 0; partner conversion is measured only.
