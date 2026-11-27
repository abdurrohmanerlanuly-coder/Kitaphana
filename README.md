# Kitaphana — Онлайн кітапхана (React + Vite)

## Іске қосу
```bash
npm install
npm run dev
```
Браузерде http://localhost:5173 ашыңыз. Әкімші панелі: `/admin`, PIN: `admin123`.

## Supabase (міндетті емес)
`.env.example` файлын `.env` деп көшіріп, URL мен anon кілтті жазыңыз, `supabase.sql` скриптін орындаңыз
және Storage-та `covers` (public) bucket жасаңыз. Кілттер жоқ болса, деректер LocalStorage-те сақталады.

## Жариялау (Vercel)
GitHub-қа жүктеңіз → Vercel-де Import → Framework: Vite (Build: `npm run build`, Output: `dist`).
Vercel-де Environment Variables бөліміне `VITE_SUPABASE_URL` және `VITE_SUPABASE_ANON_KEY` қосыңыз.
