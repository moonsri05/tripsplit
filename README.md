# TripSplit

Collaborative group trip planner with multi-stop routes and smart expense settlement.
Built for the GDG IIT Patna x Hack2Skill TripSplit 1-day solo hackathon.

**Live site:** <PASTE VERCEL URL>  
**Demo trip:** open the site and tap **Load demo trip** (Rajasthan scenario from the problem statement).

## Features (core)
- Create a trip (name, origin, destination, dates, base currency); invite by join code or link; roles: Admin and Member.
- Join at any time (join date/time recorded); Admin can mark people left/active from a date.
- Multi-stop route: add a stop between any two stops, edit, remove, reorder; travel mode per leg (car/cab, bus, train, flight, bike, walking); arrival, departure, stay duration, notes.
- Expenses: title, amount, category, date, one payer, split among chosen people; equal or exact split; fixed/pre-booked costs.
- Live balances (paid, share, net per person).
- Close trip (Admin): total and per-person spend, category chart, day-wise chart, paid vs consumed, minimised settlement plan.
- Real-time sync for all members through Firestore listeners; every item is its own document, so simultaneous edits do not overwrite each other.
- Responsive, mobile-first UI with loading, empty and error states.

## Extra features
- Expense editing with edit count; percent and share-based splits.
- Multi-currency expenses with a stored exchange rate (converted to the base currency).
- Trip budget with progress bar and warnings at 80% and over 100%.
- UPI ID per person, copy UPI, mark settlement payments as paid.
- Route overview diagram; CSV export; built-in logic checks (Balances tab > Run logic checks).

## Tech stack
Vanilla JavaScript, Vite, Firebase (Anonymous Auth + Cloud Firestore), deployed on Vercel.

## Setup
```bash
npm install
cp .env.example .env     # fill in your Firebase web app values
npm run dev
```
1. Create a Firebase project; add a Web app and copy its config into `.env`.
2. Authentication > Sign-in method > enable **Anonymous**.
3. Firestore Database > create database; paste `firestore.rules` into the Rules tab and publish.
4. After deploying, add the deployed domain under Authentication > Settings > Authorized domains.

## Environment variables
See `.env.example`: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`. No secrets are committed.

## How the logic works
- **Money** is stored as integer paise, never floats.
- **Equal split:** base = floor(total / n); the remainder is given one paisa at a time to the first people, so shares always sum exactly to the total. Percent and share splits use largest-remainder allocation.
- **Late joiner / early leaver:** a person is eligible for an expense only if joinDate <= expenseDate and (not left or leaveDate >= expenseDate). Ineligible people are unchecked by default; only the Admin can override.
- **Payer in the split:** net = paid - share, so the payer's own share is never owed to themselves.
- **Settlement:** compute each person's net; repeatedly match the largest debtor with the largest creditor. This removes circular debts (A to B to C to A) and uses at most n-1 payments. It is a greedy method, not a proven global minimum.
- All calculations are deterministic code. No LLM is used for money.

## Known limitations
- Access control (Admin vs Member) is enforced in the UI; Firestore rules only require sign-in.
- Identity uses anonymous auth, so clearing browser data loses the user's identity on that device.

## Screenshots
Add images under `docs/` and link them here.

## Declarations
Open-source libraries: Vite, Firebase JS SDK. <State here any AI assistance or boilerplate used, as the hackathon rules require.>
