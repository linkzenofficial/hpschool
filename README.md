# Horizon Public School – Dynamic Modern School Website

A modern, responsive, and dynamic school website developed for **Horizon Public School, Garia Chatala, Barpeta, Assam – 781312** (Estd. 2026).

---

## 🎨 Branding & Identity
- **School Name:** HORIZON PUBLIC SCHOOL
- **Type:** Residential cum Day Boarding English Medium School
- **Address:** Garia Chatala, Barpeta, Assam – 781312
- **Established:** 2026
- **Helpline / Contact:** 9864366698
- **Email:** horizonps2026@gmail.com
- **Official Colour Scheme:** Royal Blue (`#0b2545`, `#133e7c`), Pure White (`#ffffff`), and Rich Golden-Yellow (`#f59e0b`, `#fbbf24`, `#d97706`).

---

## 🚀 Key Features

### 1. Public Website & Sections
- **Top Notification Bar:** Direct click-to-call (`9864366698`), email (`horizonps2026@gmail.com`), social media links, Admissions Open badge, and quick Admin portal link.
- **Sticky Luxury Navigation Bar:** Official school crest, responsive mobile drawer menu, and instant admission action buttons.
- **Breaking News Ticker:** Dynamic live ticker for circulars and admission deadlines.
- **Animated Hero Section:** Multi-slide school showcase with crossfade transitions, official headline, floating key metric cards (Estd. 2026, 100% Care, 24 Smart Classes, 5+ Acre Campus), and calls to action.
- **About Us Section & Page:** School history, Vision, Mission, Core Philosophical Pillars, and Principal's message with photo.
- **Academics Section & Page:** Interactive wing breakdown (Pre-Primary, Primary, Middle School, Secondary & Senior Secondary), pedagogical methodology, and searchable Faculty Directory.
- **World-Class Facilities:** Smart 4K Classrooms, Science Laboratories (Physics, Chemistry, Biology), Computer & AI Coding Lab, Central Knowledge Library, Sports Complex & Athletics, Residential Hostels & Hygienic Mess, and 24/7 Security.
- **Online Admission Enquiry Form:**
  - Form validation for student name, parent name, 10-digit mobile number, class applying for, and facility preference (Residential vs. Day Boarding).
  - Generates instant official **Application Reference Number** (e.g. `HPS-ADM-2026-XXXX`).
  - Festive **Confetti** celebration upon submission.
  - Automatically syncs to the Admin Dashboard.
- **Notice Board & Events:** Searchable circulars, category filter pills (Admissions, Scholarship, Academic, Hostel, Circular), pinned priority notices, document preview & download, and upcoming events schedule.
- **Photo Gallery with Lightbox:** Responsive masonry/grid layout with category filters and interactive full-screen Lightbox viewer (next/prev, captions, ESC key support).
- **Testimonials:** Verified reviews and experiences from residential & day-boarding parents, students, and educators.
- **Contact Us:** Interactive Google Maps embed for Garia Chatala, Barpeta, direct contact cards, FAQ accordion, and inquiry form.
- **Footer:** School crest, quick links, academic programmes, contact details, and copyright.

---

## 🔐 Admin Dashboard (`/admin/login` & `/admin/dashboard`)
Fully dynamic administrative panel built directly into the frontend with client-side persistence (`localStorage`):
- **Admin Authentication:**
  - **Super Admin:** `admin` / `admin123`
  - **Principal Office:** `admin@horizonps.edu` / `Admin@2026`
  - Quick one-click demo credentials buttons on the login screen.
- **Overview KPIs:** Real-time counter for admissions, new inquiries, active notices, events, gallery photos, and faculty profiles.
- **Manage Admissions:** Filter by status (New, Under Review, Admitted, Rejected), search, update application status, and delete.
- **Manage Notices:** Create, edit, pin to top, and delete notices with instant reflection on the website.
- **Manage Events:** Add, edit, and delete school calendar events.
- **Manage Gallery:** Add new photos via URL or local file upload (with automatic instant preview) and delete.
- **Manage Faculty:** Add teachers, roles, qualifications, experience, and photo.
- **School Information & Ticker:** Update contact phone, email, address, working hours, principal message, and announcement ticker in real time.
- **Manage Contact Messages:** View inquiries from parents and mark them as replied.
- **Reset Demo Data:** One-click button to restore original default seed data.

---

## 🛠️ Technology Stack
- **Framework:** React.js (v18)
- **Bundler & Dev Server:** Vite (v5)
- **Styling:** Tailwind CSS (v3), PostCSS, Autoprefixer
- **Icons:** Lucide React & React Icons
- **Routing:** React Router DOM (v6)
- **Animations:** Framer Motion & Canvas Confetti

---

## 💻 How to Run the Website Locally

1. Open your terminal in this directory:
   ```bash
   cd "d:\Web\Horizon Public School"
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser at:
   ```
   http://localhost:5173
   ```

4. Build for production:
   ```bash
   npm run build
   ```

