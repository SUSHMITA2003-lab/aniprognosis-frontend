# AniPrognosis Frontend

Responsive React + Vite frontend for the AniPrognosis Spring Boot backend. The UI uses off-white, warm gray, and muted sage tones, with a mobile navigation menu and dedicated landing, features, contact, sign-in, sign-up, dashboard, pet profile, AI assistant, consultation, store, community, and account profile screens.

## Start locally

1. Install Node.js 20.19+ (or Node.js 22.12+).
2. Open a terminal in this `aniprognosis-frontend` folder and run:

   ```powershell
   npm install
   Copy-Item .env.example .env
   npm run dev
   ```

3. Open the local URL printed by Vite, usually `http://localhost:5173`.
4. Start the backend separately. The frontend defaults to `http://localhost:8080`.

Set `VITE_API_BASE_URL` in `.env` if your backend uses another URL. The backend must allow the frontend origin through its `FRONTEND_ORIGIN` setting.

## Connected interactions

- Sign up and sign in call `/api/auth/register` and `/api/auth/login`; the bearer token is stored in local storage for this demo.
- Pet profile CRUD calls `/api/pets`; AI questions call `/api/assistant/ask` and show returned references and pages.
- Consultation requests and optional private image uploads use `/api/consultations` and `/api/consultations/{id}/attachments`.
- Store listings/orders, pet community listings/interests, account profile updates, and professional-role requests connect to the corresponding backend routes.
- The contact form is a UI-only demo and does not send email. Connect it to a backend contact endpoint before production.

The assistant is educational support and not a veterinary diagnosis. Urgent symptoms need a veterinarian. Image uploads are for veterinary review; this frontend does not claim to identify disease from images.
