# Admin panel setup

The admin panel at `/admin` lets club admins edit the team, events, sponsors, hackathon editions and site text and links, and upload images. It runs on Firebase's free Spark plan: Authentication handles login and Firestore holds the content and images. Until the steps below are done, the site keeps showing the defaults from `src/lib/data.ts`, and `/admin` shows a "not set up yet" notice.

## 1. Create the Firebase project

1. Go to <https://console.firebase.google.com>, click **Add project** and follow the steps. Google Analytics is not needed.
2. On the project overview page, click the **Web** icon (`</>`) to add a web app. Any nickname works, and Hosting is not needed.
3. Firebase shows a `firebaseConfig` object. Keep it open: you need `apiKey`, `authDomain`, `projectId` and `appId`.

## 2. Turn on email/password login

1. Go to **Build → Authentication → Get started → Sign-in method** and enable **Email/Password**.
2. Go to **Authentication → Settings → User actions** and **untick "Enable create (sign-up)"**, so that nobody can register themselves.
3. Go to **Authentication → Users → Add user** and add each admin's email and a strong password.

## 3. Create the database

1. Go to **Build → Firestore Database → Create database**. Pick a location near India (for example `asia-south1`) and start in **production mode**.
2. Open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules), and click **Publish**.
3. Open the **Data** tab, click **Start collection** and name it `admins`.
   - For **Document ID**, enter the admin's email **in lowercase** (for example `someone@cmrit.ac.in`).
   - Add one field, such as `name` (string) = their name.
   - Add one document per admin. Only these emails can save changes.

## 4. Add the keys to Vercel

1. In Vercel, open the project and go to **Settings → Environment Variables**.
2. Add the four values for Production, Preview and Development:

| Name | Value from `firebaseConfig` |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | `appId` |

3. Redeploy: go to **Deployments**, open the latest deployment's **⋯** menu and choose **Redeploy**.

To run locally, copy `.env.example` to `.env.local` and fill in the same values. `.env.local` is git-ignored.

These keys are meant to be public: they identify the project but don't grant access. The rules from step 3 are what stop anyone except listed admins from writing.

## Using it

- Open the site, click **Admin** in the footer and sign in.
- Each tab (Team, Events, Sponsors, Hackathon Editions, Site Text & Links) saves separately with its **Save** button. A dot on a tab means it has unsaved changes.
- Items can be added, edited, deleted and reordered with the arrows. The order in the panel is the order on the site.
- **Images:** use **Upload**. Images are resized and compressed in the browser and stored in Firestore, and their size is filled in automatically. You can also type a path to a file in `public/`, such as `/team/name.jpg`.
- Saved changes show on the live site straight away. If the refresh step fails, they show within an hour.
- The first save of a tab copies that whole section into Firestore. From then on, that section's content comes from Firestore, not from `data.ts`.
- **Forgot password:** use the link on the login page, or reset the password in Firebase → Authentication → Users.

## Adding or removing admins

Add or remove the user in **Authentication → Users**, and the matching lowercase-email document in Firestore `admins`. Admins can't be managed from inside the panel, by design.
