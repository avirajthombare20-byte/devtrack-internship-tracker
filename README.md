\# DevTrack – Internship Application Tracker



A MERN stack web application that helps students manage and track their internship applications in one place.



\## Features



\- Add new internship applications.

\- Edit existing application details.

\- Delete applications.

\- Track application status: Applied, Assessment, Interview, Offered, and Rejected.

\- Search applications by company or role.

\- Filter applications by status.

\- Dashboard showing application statistics.

\- Store application data in MongoDB.



\## Technology Stack



\- \*\*Frontend:\*\* React, Vite, CSS

\- \*\*Backend:\*\* Node.js, Express.js

\- \*\*Database:\*\* MongoDB Atlas

\- \*\*ODM:\*\* Mongoose



\## Project Structure



```text

devtrack/

├── client/

├── server/

│   ├── config/

│   ├── controllers/

│   ├── models/

│   ├── routes/

│   ├── middleware/

│   └── server.js

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd devtrack

```



\### 2. Install frontend dependencies



```bash

cd client

npm install

```



\### 3. Install backend dependencies



```bash

cd ../server

npm install

```



\### 4. Configure environment variables



Create a `.env` file inside the `server` folder:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

```



Replace the placeholder with your own MongoDB connection string. Do not upload `.env` to GitHub.



\### 5. Run the backend



From the `server` directory:



```bash

npm run dev

```



\### 6. Run the frontend



Open another terminal:



```bash

cd client

npm run dev

```



Open the local URL shown by Vite, usually `http://localhost:5173`.



\## API Endpoints



| Method | Endpoint | Purpose |

|---|---|---|

| GET | `/api/health` | Check API status |

| GET | `/api/applications` | Get all applications |

| POST | `/api/applications` | Add an application |

| PUT | `/api/applications/:id` | Update an application |

| DELETE | `/api/applications/:id` | Delete an application |



\## Project Purpose



This project was developed as a practical exercise to apply MERN stack concepts, REST API development, database integration, and frontend-backend communication.



\## Author



Aviraj Thombare

