# DevTrack – Internship Application Tracker

DevTrack is a simple MERN stack application built to help students keep track of their internship applications without managing everything in spreadsheets or scattered notes.

It provides a single dashboard where users can add applications, update their progress, search for opportunities, and keep track of their results.

## Features

- **Dashboard:** View the total number of applications, interviews, offers, and rejections.
- **Application Management:** Add, edit, and delete internship applications.
- **Status Tracking:** Track applications through Applied, Assessment, Interview, Offered, and Rejected.
- **Search:** Find applications by company name or job role.
- **Filtering:** Filter applications based on their current status.
- **Notes:** Store additional details about each application.
- **Database Storage:** Save application records in MongoDB.
- **Validation and Error Handling:** Handle invalid input and API errors.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| API | REST API |
| Development Tools | VS Code, Code0, Git, GitHub |

## Project Structure

```text
devtrack/
├── client/                 # React frontend
│   └── src/
├── server/                 # Express backend
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── .env                # Local environment variables
├── screenshots/
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/avirajthombare20-byte/devtrack-internship-tracker.git
cd devtrack-internship-tracker
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal from the project root:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string. Keep this file private and never commit it to GitHub.

### 5. Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

You can check whether the API is running at:

`http://localhost:5000/api/health`

### 6. Start the frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing and Validation

The application was tested manually to check its main workflows and API behaviour.

The following checks were performed:

- Created, edited, and deleted application records.
- Checked search and status filtering.
- Refreshed the dashboard to verify that records persisted.
- Tested API requests with valid and invalid data.
- Checked how the API handles invalid application IDs and records that do not exist.
- Verified that the frontend connects to the backend and MongoDB.
- Ran the frontend lint and production build commands successfully.

Commands used:

```bash
npm run lint
npm run build
```

Both commands completed successfully during verification.

## Use of Code0

Code0 was used as a development assistant during the project. Its suggestions were reviewed and checked rather than accepted without verification.

Some of the development activities where it helped included:

1. **Dashboard improvements:** Assisted with refining the dashboard layout and visual presentation.
2. **Frontend styling:** Helped improve the CSS, spacing, colours, and overall consistency of the interface.
3. **Component refinement:** Assisted with frontend changes in `App.jsx` and related styling.

After making changes, the application was checked manually. The frontend lint and production build were also run to catch potential issues.

## Screenshots

Screenshots of the application are available in the `screenshots` folder.

### Dashboard

![DevTrack Dashboard](screenshots/01-final-dashboard.png)

## Known Limitations

- The application does not currently include user authentication.
- It is designed for local development and has not yet been deployed.
- Testing has primarily been performed manually; a dedicated automated test suite is not included.

## Author

**Aviraj Thombare**

GitHub: https://github.com/avirajthombare20-byte/devtrack-internship-tracker

---

Built as part of the Frigga Cloud Software Developer Intern technical assessment.