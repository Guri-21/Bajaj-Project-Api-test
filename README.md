# Bajaj Full Stack Engineering Challenge — BFHL Graph Analyzer

A REST API and React frontend for analyzing directed graph edges — validating format, detecting cycles, constructing hierarchical trees, and returning structured insights.

## Architecture

```
bajaj-challenge/
├── backend/
│   ├── src/
│   │   ├── config/          # Environment-driven configuration
│   │   ├── controllers/     # HTTP request handlers
│   │   ├── middleware/       # Error handler
│   │   ├── routes/           # Express route definitions
│   │   ├── services/         # Business logic (edge processor, graph builder, tree builder, orchestrator)
│   │   ├── utils/            # Validator, constants
│   │   ├── app.js            # Express app setup
│   │   └── server.js         # Entry point
│   └── tests/                # Jest + Supertest tests
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API client
│   │   ├── App.jsx           # Main application
│   │   └── index.css         # Tailwind + custom styles
│   └── index.html            # Entry HTML
├── .gitignore
└── README.md
```

## Quick Start

### Prerequisites
- Node.js v18+
- npm v9+

### Backend

```bash
cd backend
cp .env.example .env      # Edit with your credentials
npm install
npm run dev               # Starts on port 3000
```

### Frontend

```bash
cd frontend
npm install
npm run dev               # Starts on port 5173 with proxy to backend
```

### Run Tests

```bash
cd backend
npm test
```

## API Documentation

### `POST /bfhl`

**Request**
```json
{
  "data": ["A->B", "A->C", "B->D", "C->E", "E->F", "X->Y", "Y->Z", "Z->X"]
}
```

**Response**
```json
{
  "user_id": "your_name_ddmmyyyy",
  "email_id": "your@email.com",
  "college_roll_number": "21CS0001",
  "hierarchies": [
    {
      "root": "A",
      "tree": { "A": { "B": { "D": {} }, "C": { "E": { "F": {} } } } },
      "depth": 4
    },
    {
      "root": "X",
      "tree": {},
      "has_cycle": true
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 1,
    "largest_tree_root": "A"
  }
}
```

### Validation Rules

| Input    | Reason           |
|----------|------------------|
| `hello`  | Not edge format  |
| `1->2`   | Not uppercase    |
| `AB->C`  | Multi-character  |
| `A-B`    | Wrong separator  |
| `A->`    | Missing child    |
| `A->A`   | Self-loop        |
| `""`     | Empty string     |

### Processing Rules

1. **Trim** whitespace before validation
2. **Deduplicate** — first occurrence kept, duplicates reported once
3. **Multi-parent** — first parent wins, later silently discarded
4. **Cycle detection** — components where every node has a parent
5. **Depth** — node count on longest root-to-leaf path
6. **Largest tree** — greatest depth, tiebreak lexicographically

## Sample curl

```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{
    "data": [
      "A->B", "A->C", "B->D", "C->E", "E->F",
      "X->Y", "Y->Z", "Z->X",
      "P->Q", "Q->R",
      "G->H", "G->H", "G->I",
      "hello", "1->2", "A->"
    ]
  }'
```

## Deployment

### Backend (Render / Railway)

1. Set the **root directory** to `backend`
2. Set **build command**: `npm install`
3. Set **start command**: `npm start`
4. Add environment variables from `.env.example`

### Frontend (Vercel / Netlify)

1. Set the **root directory** to `frontend`
2. Set **build command**: `npm run build`
3. Set **output directory**: `dist`
4. Add `VITE_API_URL` env var pointing to your deployed backend URL

## Environment Variables

| Variable               | Description                          | Example                  |
|------------------------|--------------------------------------|--------------------------|
| `PORT`                 | Backend server port                  | `3000`                   |
| `USER_ID`              | Identity field in responses          | `yourname_01011990`      |
| `EMAIL_ID`             | Your college email                   | `you@college.edu`        |
| `COLLEGE_ROLL_NUMBER`  | Your roll number                     | `21CS0001`               |
| `VITE_API_URL`         | (Frontend) Backend URL for prod      | `https://api.example.com`|

## Tech Stack

- **Backend**: Node.js, Express, Helmet, CORS
- **Frontend**: React 18, Vite, Tailwind CSS 3
- **Testing**: Jest, Supertest


- Made by: 
Gurnoor Partap Singh Bhogal
Roll Number: 2310991833
B.E. CSE 4th Year
Chitkara University, Punjab
