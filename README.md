# KabelRapi

A full-stack web application for a desk cable management and workspace organization service. Users can browse before-and-after workspace transformations by category and book a personalized desk audit session.

## Features

- **Transformation Showcase:** Browse real desk setup transformations filtered by workspace category (e.g., *Kost & Student*, *Home Office*, *Gaming Setup*) with before/after comparisons.
- **Desk Audit Booking Flow:** Interactive multi-step booking form with client-side and server-side Pydantic validation, rate limiting, and booking confirmation tracking.
- **RESTful API Architecture:** Decoupled React frontend communicating with a FastAPI backend connected to Supabase PostgreSQL.
- **Database Security:** Configured with Supabase Row Level Security (RLS) policies to separate public read access from protected booking records.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Python, FastAPI, Pydantic, Uvicorn
- **Database & Security:** Supabase (PostgreSQL, Row Level Security)

## Project Structure

```text
KabelRapi/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages (Home, Transformations, Booking)
│   │   └── services/       # API client & endpoint wrappers
│   └── .env.example
├── server/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # Versioned API routes (/api/v1)
│   │   ├── core/           # Config, CORS, rate limiting
│   │   ├── schemas/        # Pydantic request/response models
│   │   └── services/       # Supabase database queries
│   └── .env.example
└── README.md
