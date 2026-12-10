# Fact-check worksheets

One worksheet per guide, hub and checklist, generated from `content/`. A guide can only be
published once every required fact has been checked by someone other than the writer
([decisions.md](../../decisions.md), [publishing.md](../publishing.md)).

**Do not edit the worksheets here.** They are regenerated from the content, and CI fails if they
are out of date. Run `npm run factcheck` after changing any content JSON.

## For the fact-checker

1. Open the worksheet for the page (each file is named after the page, such as `angkor-wat.md`),
   then print it or copy it into a document.
2. Write your name at the top.
3. For each fact, open the official source: the site's or authority's own website, or the national
   tourism board. Don't use other travel blogs or guides as the source.
4. Tick **Correct as written**, or tick **Needs a change** and write the correct version.
5. Paste the link to the page you checked, and the date you checked it.
6. If two official sources disagree, write down both. If you can't confirm something, write
   "could not confirm". The guide will then say "check locally".
7. Also tick the box under **Sources listed on the page** once you've opened every link.
8. Return the filled-in copy.

Each worksheet takes about 30 to 60 minutes.

## After the worksheet comes back

For each fact the checker confirmed or corrected, in `content/<type>/<slug>.json`:

1. Update `text` with any correction.
2. Set `source` to the link the checker used.
3. Set `verifiedAt` to the date they checked (`YYYY-MM-DD`) and `verifiedBy` to their name or
   initials.

Then run `npm run build` and `npm run factcheck`, and follow [publishing.md](../publishing.md) to
publish. Keep the filled-in worksheet (for example as a PDF in a shared folder), not in this repo.

Facts that change often (hours, prices) should be checked again every 6 months.

## Worksheets

| Page                                        | Worksheet                                                            |
| ------------------------------------------- | -------------------------------------------------------------------- |
| Siem Reap hub                               | [siem-reap.md](siem-reap.md)                                         |
| Angkor Wat                                  | [angkor-wat.md](angkor-wat.md)                                       |
| Bayon                                       | [bayon.md](bayon.md)                                                 |
| Ta Prohm                                    | [ta-prohm.md](ta-prohm.md)                                           |
| Banteay Srei                                | [banteay-srei.md](banteay-srei.md)                                   |
| Preah Khan                                  | [preah-khan.md](preah-khan.md)                                       |
| Baphuon                                     | [baphuon.md](baphuon.md)                                             |
| Phnom Bakheng                               | [phnom-bakheng.md](phnom-bakheng.md)                                 |
| Pre Rup                                     | [pre-rup.md](pre-rup.md)                                             |
| Neak Pean                                   | [neak-pean.md](neak-pean.md)                                         |
| Bangkok hub                                 | [bangkok.md](bangkok.md)                                             |
| Wat Phra Kaew and the Grand Palace          | [wat-phra-kaew.md](wat-phra-kaew.md)                                 |
| Wat Pho                                     | [wat-pho.md](wat-pho.md)                                             |
| Wat Arun                                    | [wat-arun.md](wat-arun.md)                                           |
| Wat Saket and the Golden Mount              | [wat-saket.md](wat-saket.md)                                         |
| Wat Benchamabophit                          | [wat-benchamabophit.md](wat-benchamabophit.md)                       |
| Ayutthaya hub                               | [ayutthaya.md](ayutthaya.md)                                         |
| Wat Phra Si Sanphet                         | [wat-phra-si-sanphet.md](wat-phra-si-sanphet.md)                     |
| Wat Mahathat, Ayutthaya                     | [wat-mahathat-ayutthaya.md](wat-mahathat-ayutthaya.md)               |
| Wat Chaiwatthanaram                         | [wat-chaiwatthanaram.md](wat-chaiwatthanaram.md)                     |
| Chiang Mai hub                              | [chiang-mai.md](chiang-mai.md)                                       |
| Wat Phra That Doi Suthep                    | [wat-phra-that-doi-suthep.md](wat-phra-that-doi-suthep.md)           |
| Wat Chedi Luang                             | [wat-chedi-luang.md](wat-chedi-luang.md)                             |
| Kyoto hub                                   | [kyoto.md](kyoto.md)                                                 |
| Fushimi Inari Taisha                        | [fushimi-inari-taisha.md](fushimi-inari-taisha.md)                   |
| Kiyomizu-dera                               | [kiyomizu-dera.md](kiyomizu-dera.md)                                 |
| Kinkaku-ji                                  | [kinkaku-ji.md](kinkaku-ji.md)                                       |
| Tenryū-ji                                   | [tenryu-ji.md](tenryu-ji.md)                                         |
| Ginkaku-ji                                  | [ginkaku-ji.md](ginkaku-ji.md)                                       |
| Ryōan-ji                                    | [ryoan-ji.md](ryoan-ji.md)                                           |
| Sanjūsangen-dō                              | [sanjusangen-do.md](sanjusangen-do.md)                               |
| Nara hub                                    | [nara.md](nara.md)                                                   |
| Tōdai-ji                                    | [todai-ji.md](todai-ji.md)                                           |
| Kasuga Taisha                               | [kasuga-taisha.md](kasuga-taisha.md)                                 |
| Kōfuku-ji                                   | [kofuku-ji.md](kofuku-ji.md)                                         |
| Buddhist etiquette                          | [buddhist-etiquette.md](buddhist-etiquette.md)                       |
| Shinto shrine and Japanese temple etiquette | [japan-shrine-temple-etiquette.md](japan-shrine-temple-etiquette.md) |
