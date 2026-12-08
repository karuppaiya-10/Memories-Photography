# Memories Photography

A full-stack photography portfolio, booking enquiry, and studio management web application built for **Memories Photography Trichy**. The platform pairs a responsive **React + Vite** frontend with a **Django REST Framework** backend and supports **PostgreSQL** (with automatic local **SQLite** fallback for development).

Repository: <https://github.com/karuppaiya-10/Memories-Photography>

---

## 1. Project Overview

Memories Photography showcases wedding, portrait, cultural, and event photography services while giving studio administrators a protected portal to manage portfolio projects, gallery images, service packages, and client enquiries.

---

## 2. Main Features

### Public Website
- **Home (`/`)**: Brand hero showcase, photography highlights, and direct navigation to services and booking.
- **About (`/about`)**: Studio story, founder profile, and photography vision.
- **Projects (`/projects`, `/projects/:slug`)**: Curated portfolio projects by category (`wedding`, `portrait`, `travel`, `nature`, `event`, `cultural`) with project details and gallery previews.
- **Services (`/services`)**: Photography & videography service packages with pricing, duration, and booking links.
- **Blog (`/blog/*`)**: Paginated journal posts authored by the studio (`GET /api/posts/`).
- **Contact (`/contact`)**: Studio contact information, business hours, social links, and an enquiry submission form (`POST /api/contact/`).

### Admin Portal
- **Token-Authenticated Login (`/admin`, `/admin/login`)**: Case-insensitive username or email authentication via `POST /api/admin/login-token/` returning a DRF `Token`.
- **Dashboard (`/admin/dashboard`)**: Overview metrics (`GET /api/admin/stats/`) for projects, gallery images, services, testimonials, and client enquiries.
- **Portfolio & Content Management**:
  - **Projects (`/admin/projects`)**: Create, edit, feature, and delete portfolio projects.
  - **Gallery (`/admin/gallery`)**: Upload, categorize, and manage gallery photos.
  - **Services (`/admin/services`)**: Manage service packages, pricing, ordering, and active status.
  - **Enquiries (`/admin/enquiries`)**: View client contact submissions and mark messages as read.
- **Django Admin (`/admin/`)**: Built-in Django administration interface for `Photographer`, `Service`, `Project`, `GalleryImage`, `Testimonial`, `ContactMessage`, `SiteSettings`, and `Post`.

---

## 3. Technologies Used

### Frontend (`client/`)
- **React** (`^19.3.0`) & **React DOM** (`^19.3.0`)
- **React Router DOM** (`^6.30.6`)
- **Axios** (`^1.20.0`)
- **Vite** (`^8.3.1`) & **@vitejs/plugin-react** (`^6.1.1`)
- Custom responsive CSS architecture (`base.css`, `variables.css`, `layout.css`, `components.css`, `admin.css`)

### Backend (`memories/`, `api/`)
- **Python** (tested with Python 3.14)
- **Django** (`>=6.1.1`)
- **Django REST Framework** (`>=3.18.1`)
- **django-cors-headers** (`>=4.9.0`)
- **python-dotenv** (`>=1.2.3`)
- **Pillow** (`>=12.3.0`)
- **psycopg2-binary** (`>=2.9.13`)

### Database
- **PostgreSQL** (primary configured engine via `DB_ENGINE=postgresql`)
- **SQLite** (`db.sqlite3`, supported directly via `DB_ENGINE=sqlite` or automatic fallback when `STRICT_DB=False` and local PostgreSQL is not running)

---

## 4. Project Folder Structure

```text
Web/
├── api/                        # Django REST API app
│   ├── migrations/             # Database schema migrations
│   ├── admin.py                # Django admin registrations
│   ├── apps.py                 # App configuration
│   ├── health.py               # Health check endpoint
│   ├── models.py               # Photographer, Service, Project, GalleryImage, Testimonial, ContactMessage, SiteSettings, Post
│   ├── seed_data.py            # Sample portfolio, services, testimonials & blog seeder
│   ├── serializers.py          # DRF serializers
│   ├── tests.py                # API unit & integration tests
│   ├── urls.py                 # API routes (/api/*)
│   └── views.py                # Public & admin-protected DRF views
├── client/                     # React + Vite frontend
│   ├── public/                 # Favicons and static public images
│   ├── src/
│   │   ├── api/client.js       # Axios client with token interceptor
│   │   ├── components/         # Blog, common (ProtectedRoute), layout, UI components
│   │   ├── contexts/           # AuthContext & DataContext
│   │   ├── data/               # Static gallery fallback data
│   │   ├── pages/              # Public pages & admin portal pages (pages/admin/)
│   │   ├── styles/             # Stylesheets (variables, base, layout, components, admin)
│   │   ├── App.jsx             # Frontend route definitions
│   │   └── main.jsx            # React entry point
│   ├── index.html              # HTML entry with favicon configuration
│   ├── package.json            # Frontend dependencies & scripts
│   ├── package-lock.json       # Locked npm dependency tree
│   └── vite.config.js          # Vite dev server (port 3000) & /api, /media proxy
├── memories/                   # Django project configuration
│   ├── asgi.py
│   ├── settings.py             # Env-driven Django, CORS, DRF & DB configuration
│   ├── urls.py                 # Root URL routing
│   └── wsgi.py
├── .env.example                # Environment variable template
├── .gitignore                  # Git exclusion rules
├── generate_favicon_from_logo.py
├── generate_images.py
├── make_favicon.py
├── manage.py                   # Django CLI entry point
├── migrate_to_postgres.py      # PostgreSQL setup, migration & data load helper
├── requirements.txt            # Python dependencies
├── seed_services.py            # Photography service package seeder
└── README.md
```

---

## 5. Prerequisites

- **Python** 3.12+ (verified on Python 3.14)
- **Node.js** `^20.19.0` or `>=22.12.0` (required by Vite 8) and **npm**
- **PostgreSQL** (optional if using SQLite; required if running with PostgreSQL or `STRICT_DB=True`)
- **Git**

---

## 6. Environment Variable Configuration

Copy `.env.example` to `.env` in the project root and replace every placeholder with your own values:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

### Root `.env` Variables (from `.env.example`)

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `DB_ENGINE` | Database backend (`postgresql` or `sqlite`) | `postgresql` |
| `DB_NAME` | PostgreSQL database name (required when `DB_ENGINE=postgresql`) | `your_database_name` |
| `DB_USER` | PostgreSQL username (required when `DB_ENGINE=postgresql`) | `your_database_user` |
| `DB_PASSWORD` | PostgreSQL password (required when `DB_ENGINE=postgresql`) | `your_database_password` |
| `DB_HOST` | PostgreSQL server host | `localhost` |
| `DB_PORT` | PostgreSQL server port | `5432` |
| `SECRET_KEY` | **Required.** Django cryptographic secret key | Generate a strong random key |
| `DEBUG` | Django debug mode (`False` by default) | `False` (use `True` only locally) |
| `ALLOWED_HOSTS` | Comma-separated allowed hostnames | `localhost,127.0.0.1` |
| `CORS_ALLOW_ALL_ORIGINS` | Allow all CORS origins (`False` by default) | `False` |
| `CORS_ALLOWED_ORIGINS` | Comma-separated allowed frontend origins | `http://localhost:3000,http://127.0.0.1:3000` |

Optional backend environment flags supported in `memories/settings.py`:
- `STRICT_DB` (`False` by default): Set to `True` in production to fail instead of falling back to SQLite if PostgreSQL is unreachable.
- `DB_CONN_MAX_AGE` (`600` by default): Persistent PostgreSQL connection lifetime in seconds.

> **Important:** `memories/settings.py` raises `ImproperlyConfigured` if `SECRET_KEY` is missing, or if `DB_NAME`, `DB_USER`, or `DB_PASSWORD` is missing when `DB_ENGINE=postgresql`. If you want to run locally with SQLite only, set `DB_ENGINE=sqlite` in `.env` (or provide your local PostgreSQL credentials with `STRICT_DB=False`).

### Optional Frontend Environment (`client/.env`)

By default, `client/src/api/client.js` calls `/api`, which `client/vite.config.js` proxies directly to `http://127.0.0.1:8000`. If deploying frontend and backend on separate origins, create `client/.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

---

## 7. Step-by-Step Installation Instructions

### Backend Setup & Run Commands

1. **Create and activate a Python virtual environment** from the project root (`Web/`):

   **Windows (PowerShell):**
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```

   **macOS / Linux:**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure `.env`** (see Section 6) and generate a Django `SECRET_KEY`:
   ```bash
   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```

4. **Apply database migrations and create an admin account** (see Section 8 below).

5. **Run Django system checks & API tests (optional verification):**
   ```bash
   python manage.py check
   python manage.py test api
   ```

6. **Start the Django development server** (runs on `http://127.0.0.1:8000`):
   ```bash
   python manage.py runserver 8000
   ```

---

### Frontend Setup & Run Commands

1. **Open a second terminal and navigate to `client/`:**
   ```bash
   cd client
   ```

2. **Install npm dependencies:**
   ```bash
   npm install
   ```

3. **Start the Vite development server** (runs on `http://localhost:3000`):
   ```bash
   npm run dev
   ```

4. **Build for production (when deploying):**
   ```bash
   npm run build
   npm run preview
   ```

---

## 8. Database Migration Instructions

### Option A: Using SQLite (Quick Local Setup)
1. In `.env`, set:
   ```env
   DB_ENGINE=sqlite
   ```
2. Run migrations:
   ```bash
   python manage.py migrate
   ```
3. Create an admin user:
   ```bash
   python manage.py createsuperuser
   ```
4. (Optional) Seed sample content:
   ```bash
   python seed_services.py
   ```
   Or load full sample portfolio/blog/gallery records:
   ```bash
   python manage.py shell -c "import api.seed_data as s; s.run()"
   ```

### Option B: Using PostgreSQL
1. Ensure the PostgreSQL server is running and create your database/user matching `.env`.
2. In `.env`, set `DB_ENGINE=postgresql` along with `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, and `DB_PORT`.
3. Either run standard Django migrations:
   ```bash
   python manage.py migrate
   python manage.py createsuperuser
   ```
   **Or** run the included PostgreSQL initialization helper (verifies connectivity, creates the database if needed, and runs `manage.py migrate`):
   ```bash
   python migrate_to_postgres.py
   python manage.py createsuperuser
   ```

---

## 9. How to Clone and Run on Another Computer

1. **Clone the repository:**
   ```bash
   git clone https://github.com/karuppaiya-10/Memories-Photography.git
   cd Memories-Photography
   ```
2. **Set up environment variables:**
   - Copy `.env.example` to `.env`.
   - Set a newly generated `SECRET_KEY`, `DEBUG=True` (for local dev), and either `DB_ENGINE=sqlite` or your local PostgreSQL credentials.
3. **Install & initialize backend:**
   ```bash
   python -m venv venv
   # Activate venv (Windows: .\venv\Scripts\Activate.ps1 | macOS/Linux: source venv/bin/activate)
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py createsuperuser
   python manage.py runserver 8000
   ```
4. **Install & run frontend (in a new terminal):**
   ```bash
   cd client
   npm install
   npm run dev
   ```
5. Open `http://localhost:3000/` for the public site and `http://localhost:3000/admin` to sign in with the superuser account you created.

---

## 10. Security Notes

- **Never commit `.env`, database files (`*.sqlite3`, `*.db`), `datadump.json`, or log files.** These are excluded by `.gitignore`.
- **No hardcoded secrets:** `SECRET_KEY` and PostgreSQL credentials (`DB_NAME`, `DB_USER`, `DB_PASSWORD`) have no insecure fallback values and must be supplied via environment variables.
- **Production defaults:**
  - Keep `DEBUG=False` in production.
  - Restrict `ALLOWED_HOSTS` to your production domain(s).
  - Keep `CORS_ALLOW_ALL_ORIGINS=False` and list only trusted frontend origins in `CORS_ALLOWED_ORIGINS`.
  - Set `STRICT_DB=True` in production so the backend does not silently fall back to SQLite if PostgreSQL is unavailable.
- **Admin accounts:** Always create admin credentials using `python manage.py createsuperuser` with a strong password rather than sharing default passwords or fixture dumps.
