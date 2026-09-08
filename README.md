# BRTQ

BRTQ is a browser-based learning and technology services platform. It combines a public company website with a student/intern dashboard, a live and recorded class catalog, and a client-side administrator workspace for publishing lectures.

## Highlights

- Public landing page for training, technology services, courses, testimonials, FAQs, and contact information
- Student registration and login flow
- Student dashboard with course progress, projects, assignments, mentoring, and resource links
- Live and recorded class catalog with `All`, `Live`, and `Recorded` filters
- Admin lecture publishing for live or recorded sessions
- Admin lecture deletion and learner directory views
- Theme switching, multilingual interface support, animated counters, FAQ accordion, and a rule-based chatbot
- Responsive layouts for desktop and mobile browsers

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Public landing page, authentication modals, translations, theme controls, chatbot, services, courses, FAQs, and contact sections |
| `student.html` | Student/intern dashboard with progress, courses, projects, assignments, mentoring, and resources |
| `classes.html` | Live and recorded class catalog with filters and external join/watch links |
| `admin.html` | Admin dashboard for lecture publishing, lecture management, account statistics, and people directory |

## Project Structure

```text
BRTQ/
|-- index.html       Public website and authentication UI
|-- student.html     Student and intern dashboard
|-- classes.html     Live and recorded class catalog
|-- admin.html       Administrator workspace
|-- style.css        Shared landing-page styles
|-- script.js        Public page interactions and authentication
|-- lectures.js      Class catalog loading and filtering
|-- admin.js         Admin authorization and lecture management
|-- README.md        Project documentation
```

## Application Flow

```mermaid
flowchart LR
	Visitor[Visitor] --> Home[index.html]
	Home --> Register[Register account]
	Home --> StudentLogin[Student login]
	Home --> AdminLogin[Admin login]
	Register --> Candidates[(localStorage: brtqCandidates)]
	StudentLogin --> Candidates
	StudentLogin --> Student[student.html]
	Student --> Session[(localStorage: brtqUser)]
	AdminLogin --> Admin[admin.html]
	Admin --> Session
	Admin --> Publish[Publish lecture]
	Publish --> Lectures[(localStorage: brtqLectures)]
	Lectures --> Classes[classes.html]
```

## Data Model

The application is fully client-side. It uses browser `localStorage` instead of a server, database, or API.

| Key | Used for |
| --- | --- |
| `brtqCandidates` | Registered student and intern accounts |
| `brtqUser` | Current logged-in user/session data |
| `brtqAdmin` | Optional customized admin credentials |
| `brtqLectures` | Admin-created live and recorded lecture records |
| `theme` | Selected light or dark theme |
| `language` | Selected interface language |

Lecture publishing follows this path:

```mermaid
sequenceDiagram
	participant A as Admin
	participant AJ as admin.js
	participant S as Browser localStorage
	participant LJ as lectures.js
	participant C as classes.html

	A->>AJ: Submit lecture form
	AJ->>S: Save record in brtqLectures
	A->>C: Open class catalog
	C->>LJ: Load published lectures
	LJ->>S: Read brtqLectures
	S-->>LJ: Return lecture records
	LJ-->>C: Render lecture cards and filters
```

## Default Admin Login

The default demo administrator credentials are:

```text
Email:    admin@brtq.com
Password: BRTQ@Admin2026
```

These credentials are included for local demonstration only. They must be replaced with real server-side authentication before deploying this project publicly.

## Run Locally

No package manager, build step, or dependency installation is required. A local HTTP server is recommended because browser security rules can restrict features when HTML files are opened directly from disk.

Using Python:

```bash
cd C:\Users\asus\OneDrive\Desktop\BRTQ
python -m http.server 8000
```

Open [http://localhost:8000/index.html](http://localhost:8000/index.html) in a browser.

The pages also load Google Fonts and Font Awesome from CDNs, so an internet connection may be required for the complete visual experience. The local image asset `BRTQ logo.jpeg` should remain in the project directory.

## Important Limitations

This repository is a client-side prototype and is not production-ready authentication or content management software.

- Accounts, sessions, lectures, and credentials are stored in browser `localStorage` and can be viewed or modified by the user.
- The admin login is only a front-end check; it does not protect data from inspection.
- The student dashboard currently presents mostly static demo content and does not calculate progress from a backend.
- The contact form does not send messages to a server.
- Several dashboard, blog, support, social, and sample class links are placeholders using `#`.
- Data is local to each browser profile and is not shared between users or devices.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`
- Google Fonts and Font Awesome CDN resources

## Future Improvements

- Add a secure backend with database-backed users, courses, lectures, and enrollments
- Replace client-side authentication with hashed passwords and server sessions or a trusted identity provider
- Connect contact and registration forms to validated API endpoints
- Make student progress, assignments, mentoring, and resources user-specific
- Add automated tests and deployment configuration
