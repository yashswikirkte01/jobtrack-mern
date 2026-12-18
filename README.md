# JobTrack — Full-Stack MERN Job & Interview Application Tracker

JobTrack is a lightweight full-stack web application built with the **MERN stack (MongoDB, Express.js, React.js, Node.js)** to help students and job seekers organize job applications, track interview stages, filter by status, and monitor overall progress from a single dashboard.

---

## Features & Functionality

- **Full CRUD Operations:** Create, view, edit, and delete job applications with company, role, status, location, job URL, applied date, and notes.
- **Stage Workflow Tracking:** Update application stages directly from each card (`Applied`, `OA / Assessment`, `Interview`, `Offer`, `Rejected`).
- **Live Summary Dashboard:** Real-time counts for Total, Applied, OA/Assessment, Interview, Offer, and Rejected applications computed on the backend.
- **Search & Filtering:** Filter applications by status pills and search dynamically by company or role (case-insensitive, debounced).
- **Validation & Error Handling:** Mongoose schema validation (required fields, URL format, enum constraints, character limits) paired with centralized Express error middleware for invalid MongoDB ObjectIds (`400`), missing records (`404`), and server errors (`500`).

---

## Technologies Used

- **Frontend:** React.js (Vite), Axios, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (local via MongoDB Compass) & Mongoose ODM
- **Development & Testing:** Nodemon, Node.js built-in `fetch` API test script, Code0 VS Code Extension (`frigga.code0`)

---

## Application Architecture

```text
jobtrack-mern/
├── server/
│   ├── config/db.js                   # MongoDB connection setup
│   ├── models/Application.js          # Mongoose schema & validations
│   ├── controllers/applicationController.js  # CRUD, filtering, and stats logic
│   ├── routes/applicationRoutes.js    # REST API route definitions
│   ├── middleware/errorHandler.js     # Centralized CastError & ValidationError handler
│   ├── testApi.js                     # Automated 7-case API verification script
│   ├── server.js                      # Express app entry point
│   └── .env.example                   # Environment variable template
├── client/
│   ├── src/
│   │   ├── api/applications.js        # Axios API client wrapper
│   │   ├── components/
│   │   │   ├── StatsBar.jsx           # Summary metrics bar
│   │   │   ├── ApplicationForm.jsx    # Create & edit form with validation
│   │   │   └── ApplicationCard.jsx    # Application item with inline status update
│   │   ├── App.jsx                    # Main state, search, and filter orchestration
│   │   └── App.css                    # Responsive layout and component styles
├── docs/
│   └── dashboard.png                  # Application screenshot
└── README.md
```

### API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check endpoint |
| `GET` | `/api/applications` | Fetch all applications (supports `?status=` and `?search=`) + summary stats |
| `GET` | `/api/applications/:id` | Fetch a single application by ID |
| `POST` | `/api/applications` | Create a new application |
| `PUT` | `/api/applications/:id` | Update an existing application or its status |
| `DELETE` | `/api/applications/:id` | Delete an application |

---

## Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

### 1. Clone the Repository
```bash
git clone [https://github.com/yashswikirkte01/jobtrack-mern.git](https://github.com/yashswikirkte01/jobtrack-mern.git)
cd jobtrack-mern
```

### 2. Configure & Install Backend
```bash
cd server
npm install
cp .env.example .env
```
Update `server/.env` if needed:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

### 3. Install Frontend
```bash
cd ../client
npm install
```

---

## Running the Application

Open two terminals from the project root:

**Terminal 1 — Start Backend (`http://localhost:5000`):**
```bash
cd server
npm run dev
```

**Terminal 2 — Start Frontend (`http://localhost:5173`):**
```bash
cd client
npm run dev
```

---

## Testing & Verification

With the backend server running, execute the automated API test suite from the project root:
```bash
node server/testApi.js
```

**Verified Test Cases (7/7 Passing):**
1. `GET /api/health` returns `200 OK`
2. `POST /api/applications` with missing required fields returns `400 Bad Request`
3. `POST /api/applications` with valid payload returns `201 Created`
4. `GET /api/applications?search=Frigga` returns matching records (`200 OK`)
5. `PUT /api/applications/:id` updates status and returns updated document (`200 OK`)
6. `GET /api/applications/invalid-id-123` is caught by centralized error middleware (`400 Bad Request`)
7. `DELETE /api/applications/:id` removes the test record (`200 OK`)

---

## Screenshots

![JobTrack Dashboard](docs/dashboard.png)

---

## AI Development Experience (Code0)

During development, I used the **Code0 VS Code Extension (`frigga.code0`)** in plan/review mode to assist with scaffolding, API layer design, and testing while independently verifying and applying all changes.

1. **Mongoose Schema & Validation (`server/models/Application.js`)**
   - **How Code0 helped:** Drafted the initial `Application` schema with required fields, status enum values, character limits, and URL regex validation.
   - **Independent verification:** Verified that the optional `jobUrl` validator explicitly allows empty strings (`!v || /^https?:\/\/.+/`) so users can submit applications without a URL, and confirmed enum values match the frontend dropdowns.
   - **Outcome:** Clean, validated MongoDB schema with zero invalid-data leaks.

2. **Frontend Axios API Client (`client/src/api/applications.js`)**
   - **How Code0 helped:** Generated the Axios instance and CRUD helper functions (`fetchApplications`, `createApplication`, `updateApplication`, `deleteApplication`).
   - **Independent verification:** Reviewed the generated diff before applying, updated the base URL to support `import.meta.env.VITE_API_URL` with a local fallback, and verified query parameter forwarding (`{ params }`) for search and status filtering.
   - **Outcome:** Decoupled, reusable API layer cleanly separated from React UI components.

3. **Automated API Verification Script (`server/testApi.js`)**
   - **How Code0 helped:** Designed an end-to-end Node.js test script using built-in `fetch` covering CRUD operations, search filtering, and negative test cases.
   - **Independent verification:** Executed the script against the live Express + MongoDB server, confirmed all 7 assertions passed (including `400` responses for missing fields and malformed ObjectIds), and verified test data cleanup in MongoDB Compass.
   - **Outcome:** Repeatable automated verification of all major backend workflows.

---

## Known Limitations

- **No Authentication / Multi-User Support:** Currently designed as a single-user local tracker without JWT authentication or user accounts.
- **No Pagination:** All matching applications are returned in a single query; pagination would be needed for very large datasets.
- **Basic Search:** Uses case-insensitive regex matching on `company` and `role` rather than full-text MongoDB indexing.