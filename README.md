# Online Coding Assessment Monitoring System

This project is a beginner-friendly full-stack application for assessing coding candidates while monitoring suspicious browser behavior.

## Project Structure

- `backend/` - Node.js, Express, MongoDB backend API
- `frontend/` - React frontend with simple pages for candidate and admin interaction

## Setup

### Backend

1. Open terminal in `backend/`
2. Run `npm install`
3. Copy `.env.example` to `.env` and update values if needed.
4. Seed an admin user with `npm run seed`
5. Start server: `npm run dev`

### Frontend

1. Open terminal in `frontend/`
2. Run `npm install`
3. Start app: `npm start`

## Features

- User registration and login
- Candidate assessment submission
- Browser activity event logging
- Admin dashboard for viewing candidates, submissions, and logs

## Notes

- This is a simple learning implementation.
- It records events like copy/paste, tab switches, and right-click.
