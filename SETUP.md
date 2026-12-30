# Turn on payments (your part: about three sign-ups)

Keys are passwords. Paste them only into `.env.local` (and later Vercel), never into a chat.

**Demo only?** Do step 2 alone, after copying `.env.example` to `.env.local`. With test keys (`rzp_test_`) checkout works without a database, but no order is saved.

## 1. Database
1. Create a free project at supabase.com.
2. Open SQL Editor, paste everything from `supabase/schema.sql`, press Run.
3. Copy `.env.example` to `.env.local`.
4. From the project's API settings, copy the Project URL into `SUPABASE_URL` and a secret key into `SUPABASE_SECRET_KEY`.

## 2. Razorpay (test mode)
1. Sign up at razorpay.com and switch the dashboard to Test Mode.
2. Create API keys. Put them into `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. The id starts with `rzp_test_`.
3. Stop the site (Ctrl+C), run `npm run dev` again, add trousers to the bag and pay.
   Use the test card or UPI details from Razorpay's "test payments" documentation.
4. In Supabase, open Table Editor, `orders`: the row should say `paid`.

## 3. Put it online
1. Create an account at vercel.com (the free plan is for non-commercial use: check its terms).
2. In this folder run `npx vercel login`, then `npx vercel`.
3. Add the five values from `.env.local` under the project's Environment Variables, then run `npx vercel --prod`.
4. In Razorpay add a webhook: URL `https://YOUR-SITE.vercel.app/api/webhook`, event `order.paid`,
   and a long random secret. Put the same secret in `RAZORPAY_WEBHOOK_SECRET` on Vercel and deploy again.

## Before real customers (not done in this demo)
- The client's own Razorpay account and live keys.
- Contact, privacy, terms, refund and shipping pages.
- A limit on how often one visitor can create orders, and stock tracking.
