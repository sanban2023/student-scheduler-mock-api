# Student Scheduler Mock API

A simple mock API for the Boomi Student Scheduler Agent demo.

## Quick Start (Local)

```bash
npm install
npm start
```

The server will run on `http://localhost:9091`

## Deploy to Render (Free)

1. Push this folder to a GitHub repo
2. Go to [render.com](https://render.com) and sign up/login
3. Click **New > Web Service**
4. Connect your GitHub repo
5. Configure:
   - **Name:** student-scheduler-api
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Click **Create Web Service**

You'll get a URL like: `https://student-scheduler-api-xxxx.onrender.com`

## Update Boomi Agent

In Agent Studio, update each tool's **Base URL** to your deployed URL:

```
https://student-scheduler-api-xxxx.onrender.com
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/ws/rest/studentScheduler/studentData` | Returns student profile & completed courses |
| GET | `/ws/rest/studentScheduler/availableCourses` | Returns available courses for next semester |
| POST | `/ws/rest/studentScheduler/degreeRequirements` | Returns degree requirements (accepts `{"Concentration": "..."}`) |
| GET | `/health` | Health check |

## Demo Data

- **Student:** Sarah Mitchell, Junior, Computer Science major
- **Concentration:** Software Engineering
- **Completed:** 68 credits (11 courses)
- **Available:** 12 courses for Spring 2025
