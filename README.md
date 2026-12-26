# JR Island Meat Market: concept preview

A one-page concept site made by Dmitriy to show the owner of JR Island Meat Market (2825 Mermaid Ave, Coney Island, Brooklyn) what their own website could look like. It is **not** the official site of the shop. It is set to `noindex` and `robots.txt` disallows everything.

## What is on it
- **Signature hero: the roll-up gate.** The page opens under the shop's turquoise sign ("Fresh meat, Grocery, Lottery", with beige diamonds like the tile facade) on a ribbed steel roll-down gate. A cream enamel plate on the gate shows the live status in New York time ("Open now until 7:45 PM" or "Closed, opens 8 AM"). It rolls up by itself after 0.4 seconds and is open by 1.2 (2026-12-26, after GPT's review; the "Open up" button is gone). Scrolling opens it sooner, to show the meat counter, the headline, the rating, today's status and the Call and Directions buttons. With reduced motion the gate is not shown and nothing is pinned.
- At the counter, In the store (fresh meat and groceries as photo tiles, lottery as a panel in the style of the shop's sign, because we have no fitting photo), reviews summary with a link to all 20 Google reviews, a boardwalk photo, hours with today highlighted, a full-color Google map.
- A compact contact bar on desktop after the hero; a fixed Call / Directions bar on phones.

## Facts used
Only the shop's Google and Facebook listings: name, address, phone, hours, rating (4.8, 20 reviews), "Fresh Meat, grocery, lottery". No prices, cuts, specials or reviews are invented. The best-review slot is marked "Placeholder".

## How it was made
Two versions were built (one by Claude, one by GPT through Codex) and compared blind by GPT. GPT's version won (8.4 vs 7.2); its fix list was applied, borrowing the photo tiles, the "Pick your meat. We wrap it up." line, the hero status and the boardwalk caption from the other version.

## Placeholder photos (Unsplash License, labeled "Placeholder photo" on the page, none show the real shop)
- butcher-behind-counter.jpg: Dhiemas Afif Febriyan, https://unsplash.com/photos/QxkjTCUjoLc
- meat-case-customer.jpg: Otto Freijser, https://unsplash.com/photos/INm-vkwDxwg
- pork-display.jpg: tommao wang, https://unsplash.com/photos/kqytZ3VFb_o
- store-aisle.jpg: Bernd Dittrich, https://unsplash.com/photos/qTNxGYZX8nM
- butcher-block-lamb.jpg: Amy Vann, https://unsplash.com/photos/bNNjkJmHhq8
- coney-boardwalk.jpg: Danny Policarpo, https://unsplash.com/photos/SyN7Hxa643Y

## Preview locally
`npx http-server -p 8801 .` and open http://127.0.0.1:8801/. No build step; GitHub Pages serves the folder as is.
