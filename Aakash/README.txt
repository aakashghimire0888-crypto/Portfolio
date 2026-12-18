Aakash Ghimire
CET138 Full Stack Development | Assignment 1
Centre Court

GETTING STARTED
Extract the entire archive before opening Aakash/index.html in a current
version of Edge, Chrome, Firefox or Safari. Enable JavaScript. I use CSS
container queries, so an older browser may only show the stacked ticket.
No build step, database, account or local server is needed.

I designed the five examples to work independently. Use the numbered links
to switch topics, or open a bookmark such as index.html#javascript.
Each chapter has expandable notes and code. The About section includes
links for further reading. Only the external references require internet.

QUICK CHECKS
01  Full Stack
    Submit 7–6, then 9–6. Both should be rejected for different reasons.
    Submit 8–6 for a win. A second submission should leave the saved
    score unchanged and show a conflict. New match clears the record.
02  HTML
    Enter Alex Shah, an incomplete email and Singles. Correct the address
    to alex@example.com and register. Clear removes the pass.
03  CSS
    Set the width to 339px and then 340px with the slider or arrow keys.
    Look for the change in the court number position. Try Clay too.
04  Bootstrap
    Compare 767px with 768px. Two stacked fixtures become one row.
05  JavaScript
    Call Heads, flip once, change the call and run 100. Both win counts
    should add up to 101. Reset restores zero.

PROJECT FILES
index.html         Main page, semantic forms and explanations
portfolio.css      Custom styling, responsive rules and ticket themes
portfolio.js       Navigation, score rules, form handling and coin toss
court.svg          Tennis court illustration
fixtures.html      Isolated Bootstrap example
vendor/            Manrope font, Bootstrap 5.3.3 CSS and their licences

I simulate the API in memory. No player data is transmitted and there is no
permanent database. When the page is served over HTTP or HTTPS, the fixtures
page requests Bootstrap from jsDelivr with a pinned integrity hash. Under
file:// I use the bundled CSS. I keep that copy active if the CDN fails.
