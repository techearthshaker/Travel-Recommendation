# Experiments

A record of A/B tests: what we changed, what we expect, how to read the result and what we decided.
Run one test per page area at a time.

## v1: booking module above or below the opening hours

**Status:** built, waiting for partner offers. The "Book this visit" module only appears on guides
with at least one tour that has a partner offer in `go/config.json`. There are none until the
affiliate applications are approved ([affiliate-applications.md](affiliate-applications.md)), and
the test starts on its own when the first offers are added.

**Question:** does showing "Book this visit" before the practical facts, instead of after them,
lead more readers to book a tour, without making the guide less useful?

**Variants**

| Variant         | Where the module appears                                    |
| --------------- | ----------------------------------------------------------- |
| `below` control | After the fact cards (hours, tickets, dress code …), as now |
| `above`         | After the overview, before the opening hours                |

**How it works**

- A tiny script in each guide's `<head>` (`BOOKING_AB_SCRIPT` in `scripts/build-site.js`) picks a
  variant at random, 50/50, on every page view, before the page is drawn, so nothing moves.
- Both modules are in the page; CSS shows only the assigned one. Readers without JavaScript see
  the control.
- Nothing is stored on the reader's device: no cookies, no local storage. A reader may see
  different variants on different visits, which is fine for a per-page-view measure.
- Turn it off with `experiments.bookingPosition.enabled: false` in `content/site.json`, then
  `npm run build`. Everyone then sees the control.

**What is measured**

`ab.js` sends three `threshold:track` events, each with `experiment`, `variant` and `page`:

| Event                 | When                                    | Extra |
| --------------------- | --------------------------------------- | ----- |
| `experiment_assigned` | Every page view in the test             |       |
| `experiment_view`     | The module is at least half in view     |       |
| `booking_click`       | A partner link in the module is clicked | `pos` |

The partner links also carry the variant in their position code (`pos=book-1-above`), which `/go`
puts in the affiliate sub-ID. Partner reports therefore show **bookings and commission by
variant**, not just clicks.

**Metrics**

- **Primary:** booking clicks per page view (`booking_click` ÷ `experiment_assigned`).
- **Secondary:** bookings per page view, from partner reports by sub-ID.
- **Guardrail:** email signups per page view and scroll depth. If `above` raises clicks but
  readers stop reading the guide, that is not a win.

**When to decide**

Decide in advance and don't stop early when one variant looks ahead. With a click rate of about
3% under the control, detecting a 25% relative lift (3% → 3.75%) with 95% confidence and 80%
power needs about **9,000 page views per variant**, so 18,000 guide views in total. Run for at
least two full weeks, whatever the traffic, to cover weekday and weekend readers. If traffic is
too low to get there in eight weeks, stop, keep the control and test a bigger change instead.

**Result:** not started.

**Decision:** —
