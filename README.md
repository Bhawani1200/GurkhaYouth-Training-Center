# GurkhaYouth — Full-Stack Web Platform & Admin Portal

A complete, production-ready monorepo for **GurkhaYouth Training Center**, a pre-recruitment training center in Nepal preparing young men (aged 18–21) for **British Army (Brigade of Gurkhas)** and **Singapore Police Force (Gurkha Contingent)** selection.

---

## Repository Structure

```
GurkhaYouth Training Center/
├── GurkhaYouthBackend/     # Java 21 + Spring Boot 3.4 + PostgreSQL + Flyway REST API
├── GurkhaYouthFrontend/    # Node.js + Express.js + EJS + Tailwind CSS + PWA Frontend & Admin BFF
└── README.md               # Setup, migration, and run guide
```

---

## Key Features

### 1. Public Informative Website (`GurkhaYouthFrontend`)
- **Global Chrome:** Toggleable Ongoing Intake Banner, Utility Bar, Sticky Desktop Header, Persistent Mobile Bottom Tab Bar, Floating WhatsApp Quick Help button, Book a Consultation Modal, PWA Install Banner (`manifest.json` + `sw.js`), and 5-Column Footer with Mandatory Official Recruitment Disclaimer.
- **Homepage Sections:** Split Hero with dynamic stat counters & auto-playing photo carousel, Trust Marquee, Filterable Training Programs Grid (status tabs, real-time search, category chips with counts), Why Choose Us (5 pillars), Featured Weekly Practice Callout, Notices & Training Guides, Success Stories (English, Romanized Nepali, & Devanagari Unicode), Infinite Horizontal Gallery Strip with lightbox, Categorized Tabbed FAQ Accordion with "Collapse all", and PWA Install Banner.
- **Additional Pages:** `/programs`, `/programs/:slug`, `/packages`, `/selection-guide`, `/about`, `/notices`, `/notices/:slug`, `/success-stories`, `/gallery`, `/contact`.

### 2. Weekly Practice Questions Portal (`/practice` & `/practice/:slug`)
- Zero-login open access for trainees.
- Supports English & Devanagari (नेपाली) Unicode.
- Interactive client-side **Countdown Timer** (Start / Pause / Reset).
- Multiple question types: **MCQ** (instant check & full set score) and **Short Answer / Essay / Interview / Picture Description** (expandable Model Answer / Tips).
- **Strict Server-Side Answer Gating:** Before `answer_release_at`, the Spring Boot API strips `correctOption`, `modelAnswer`, `explanation`, and `answerPdfUrl` from responses and displays a live unlock countdown.

### 3. Protected Admin Portal (`/admin/*`)
- Secured with **Stateless JWT** (15-min Access Token + 7-day rotating Refresh Token stored in HTTP-only cookies by the Express BFF).
- **Dashboard:** Live KPI cards + Recent Inquiries & Recent Media Uploads.
- **Full Content CMS:** Hero Slides, Training Programs, Packages, Why Choose Us, Marquee Highlights, Instructors, Success Stories, Notices (OWASP HTML-sanitized), and FAQs.
- **Practice Hub:** Weekly Practice Sets manager + interactive Question Builder.
- **Student Inquiry CRM:** Search, filter by status (`NEW / CONTACTED / ENROLLED / ARCHIVED`), counselor notes, and **CSV Export** (`GET /api/v1/admin/inquiries/export`).
- **Centralized Media Library:** Direct local file uploads (`JPG, PNG, WebP, PDF` verified via Apache Tika) + Google Drive external links, Grid/List toggle, category filters, and one-click copy URL.
- **Site Settings & Profile:** Manage center info, ongoing banner, hero stat counters, WhatsApp links, and change admin password.

---

## Prerequisites

- **Backend:** Java 21 (JDK 21+), Maven 3.9+, PostgreSQL 15+
- **Frontend:** Node.js 20+, npm 10+

---

## 1. Database Setup (PostgreSQL)

Create the PostgreSQL database:

```sql
CREATE DATABASE gurkhayouth;
```

Flyway automatically runs `V1__init_schema.sql` (16 normalized tables) and `V2__seed_demo_data.sql` (realistic Nepali demo data) when the Spring Boot backend starts.

---

## 2. Running the Backend (`GurkhaYouthBackend`)

Configure environment variables (or edit `GurkhaYouthBackend/src/main/resources/application.yml`):

```bash
DB_URL=jdbc:postgresql://localhost:5432/gurkhayouth
DB_USERNAME=postgres
DB_PASSWORD=postgres
JWT_SECRET=YourLongSecureRandomSecretKeyAtLeast64CharactersLong
```

Start the Spring Boot API:

```bash
cd GurkhaYouthBackend
mvn spring-boot:run
```

- **API Base URL:** `http://localhost:8080/api/v1`
- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- **Health Check:** `http://localhost:8080/actuator/health`

### Default Seeded Admin Credentials
- **Email:** `admin@gurkhayouth.com.np`
- **Password:** `Admin@12345`

*(Change this password immediately after first login under Admin Portal → Profile & Password.)*

---

## 3. Running the Frontend (`GurkhaYouthFrontend`)

```bash
cd GurkhaYouthFrontend
npm install
npm run build:css
npm run dev
```

- **Public Website:** `http://localhost:3000`
- **Weekly Practice Portal:** `http://localhost:3000/practice`
- **Admin Portal Login:** `http://localhost:3000/admin/login`

> **Offline Preview Note:** If the Spring Boot backend is not yet running, the public pages gracefully render realistic fallback demo data so you can preview the UI immediately. The Admin Portal and form submissions require the Spring Boot backend to be running.

---

## Standardized API Response Envelope

All `/api/v1/**` endpoints return:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {},
  "meta": { "page": 0, "size": 20, "totalElements": 100, "totalPages": 5 }
}
```
