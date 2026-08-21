# AquaFlow Plumbing — i-deploy sa Vercel

Walang kailangang coding. Sundin mo lang ito mula taas pababa.

## Kailangan mo

1. Computer na may internet
2. Libreang account:
   - [GitHub](https://github.com/signup) (para sa files)
   - [Vercel](https://vercel.com/signup) — piliin **Continue with GitHub**

---

## Paraan A — pinakamadali (GitHub + Vercel website)

### 1. I-unzip ang file

I-extract ang `AquaFlow-Plumbing.zip`. Makikita mo ang folder na **aquaflow**.

### 2. I-upload sa GitHub

1. Pumunta sa [https://github.com/new](https://github.com/new)
2. Repository name: `aquaflow`
3. Public o Private — pwede Private
4. **Huwag** i-check ang “Add a README”
5. Create repository
6. Sa loob ng `aquaflow` folder, kung meron kang GitHub Desktop:
   - File → Add Local Repository → piliin ang `aquaflow` folder
   - Publish repository
7. Kung command line ang gamit:

```bash
cd aquaflow
git init
git add .
git commit -m "AquaFlow Plumbing site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aquaflow.git
git push -u origin main
```

Palitan ang `YOUR_USERNAME`.

### 3. I-connect sa Vercel

1. Pumunta sa [https://vercel.com/new](https://vercel.com/new)
2. Import ang `aquaflow` repository
3. Framework Preset: **Next.js** (automatic)
4. Root Directory: iwanang `.` (huwag palitan)
5. **Environment Variables** — idagdag:

| Name | Value |
|---|---|
| `AUTH_SECRET` | Mag-type ng mahabang random text, hal. `AquaFlowAngeles2026SecretKey!` |

6. Click **Deploy**
7. Hintayin ang “Congratulations” — mga 1–2 minuto

### 4. Buksan ang site

Bibigyan ka ng URL tulad ng:

`https://aquaflow-xxxx.vercel.app`

- Landing page: iyon mismo ang URL
- Admin: `https://aquaflow-xxxx.vercel.app/admin/login`

**Login**

- Username: `admin`
- Password: `AquaFlow@2026`

Palitan agad ang password sa Admin → **Settings**.

---

## Paraan B — Vercel CLI (kung ayaw mo ng GitHub)

Kailangan naka-install ang [Node.js 20](https://nodejs.org/).

```bash
cd aquaflow
npm install
npm install -g vercel
npx vercel login
npx vercel --prod
```

Kapag tinanong:

- Set up and deploy? **Y**
- Scope / account: Enter
- Link to existing project? **N**
- Project name: `aquaflow`
- Directory: `./` (Enter)
- Override settings? **N**

Pagkatapos, sa [Vercel Dashboard](https://vercel.com/dashboard) → Project → Settings → Environment Variables, idagdag ang `AUTH_SECRET`, tapos **Redeploy**.

---

## Custom domain (opsyonal)

Halimbawa `www.aquaflow.ph` o `aquaflowplumbing.com`:

1. Vercel project → **Settings** → **Domains**
2. Add `www.yoursite.com`
3. Sundin ang DNS instructions (A record o CNAME)
4. Hintayin mag-turn green

---

## Pagkatapos mag-deploy — i-edit ang business info

Mag-login sa `/admin/login` tapos:

| Puntahan | Ano ang palitan |
|---|---|
| **Settings** | Phone, address, email, hours, WhatsApp, password |
| **Site content** | Headline, about, FAQs |
| **Services** | Presyo at serbisyo |
| **Testimonials** | Reviews |

Ang quote form sa homepage ay papasok sa **Leads**.

---

## Mahalaga tungkol sa data

Vercel ay serverless. Ang SQLite dito ay nasa memorya ng server:

- Landing page, services, at admin **gumagana**
- Demo data ay automatic
- Ang bagong leads/jobs **maaaring ma-reset** kapag natutulog ang server (free plan)

Para sa **totoong day-to-day operations** (huwag mawala ang customers/invoices), dalawang option:

1. Gamitin pa rin ang Vercel para sa public website, at i-export/backup ang leads madalas
2. Mamaya, dagdagan ng [Turso](https://turso.tech) o [Neon](https://neon.tech) database (libre ang umpisa) — sabihin mo lang kung kailangan mo ng tulong dito

---

## Local test bago mag-deploy

```bash
cd aquaflow
npm install
npm run dev
```

Buksan: [http://localhost:3000](http://localhost:3000)

---

## Troubleshooting

| Problema | Solusyon |
|---|---|
| Build failed | Sa Vercel logs, hanapin ang red error. Karaniwan: kulang ang Node 18+. Settings → General → Node.js Version → 20.x |
| 401 sa admin | I-clear ang cookies, o i-type ulit `admin` / `AquaFlow@2026` |
| Images hindi lumalabas | Siguraduhing kasama ang folder na `public/images` sa GitHub upload |
| “Invalid credentials” | Tama ba ang password? Case-sensitive: `AquaFlow@2026` |
