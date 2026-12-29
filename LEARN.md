# How your store works

## 1. Request and response
The browser asks (a request), a server answers (a response). `app/shop/page.js` reads `?fit=baggy` from the request and builds the page.
Files named `route.js` under `app/api` answer with data instead of a page.
**Try:** create `app/api/hello/route.js` with `export function GET() { return Response.json({ message: 'hello' }); }`, then open `/api/hello`.

## 2. The database
A table is like a spreadsheet. `supabase/schema.sql` makes two: `products` and `orders`. `lib/store.js` reads and writes them.
The secret key lives only on the server, so visitors cannot touch the tables.
**Try:** change a price in Supabase, wait a minute, reload the shop twice.

## 3. Never trust the browser
Anyone can edit what their browser sends. So the bag sends only item, size and quantity, and `priceOrder` in `lib/payment.js` looks up the price.
**Try:** find where a made-up price of 1 is ignored in `lib/payment.test.js`, then run `npm test`.

## 4. Payment
1. `/api/order`: our server asks Razorpay for an order of the right amount and saves it as `created`.
2. The Razorpay popup takes the money. Card numbers never touch our site.
3. `/api/verify`: the browser brings back a signature. Only Razorpay and our server know the secret, so a match proves it is real.
4. `/api/webhook`: Razorpay also tells our server directly, in case the buyer closed the tab.

**Try:** explain to me in your own words why step 3 is needed.
