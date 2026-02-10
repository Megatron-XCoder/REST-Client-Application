# REST Client Setup Guide

## Prerequisites

- Node.js 18+ or Bun
- PostgreSQL 12+ (local or cloud-hosted)
- pnpm (recommended) or npm

## Installation & Setup

### 1. Install Dependencies

```bash
pnpm install
# or npm install
```

### 2. Database Configuration

#### Option A: Local PostgreSQL

1. Ensure PostgreSQL is running on your system
2. Update `.env.local` with your PostgreSQL credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=restclient
```

3. Create the database (if not exists):

```bash
createdb restclient
```

#### Option B: Cloud Database (Supabase, Railway, Render, etc.)

1. Get your connection string from your database provider
2. Update `.env.local`:

```env
DB_HOST=your-host.com
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=restclient
```

### 3. Initialize Database Schema

When you start the application for the first time, MikroORM will automatically:
- Create the database if it doesn't exist
- Create the `request` table with the necessary schema
- Set up proper indexes

Simply run:

```bash
pnpm dev
```

The database initialization happens automatically on the first request.

## Usage

### Running the Application

```bash
pnpm dev
```

Navigate to `http://localhost:3000` in your browser.

### Features

**Client Tab:**
- Select HTTP method (GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS)
- Enter request URL
- Add custom headers (JSON format)
- Add request body for POST/PUT/PATCH (JSON format)
- Send request and view response in real-time
- Response displays status code, response time, and formatted body

**History Tab:**
- View all previous requests with pagination (20 requests per page)
- See method, URL, status code, and response time for each request
- Click any request to load it back into the editor
- Delete requests from history
- Navigate through pages with the pagination controls

### Example Requests

**GET Request:**
- URL: `https://jsonplaceholder.typicode.com/posts/1`
- Headers: `{}`
- No body needed

**POST Request:**
- URL: `https://jsonplaceholder.typicode.com/posts`
- Headers: `{"Content-Type": "application/json"}`
- Body: `{"title": "My Post", "body": "Hello World", "userId": 1}`

## Architecture

### Backend
- **Next.js API Routes** - Handle HTTP requests and database operations
- **MikroORM** - ORM for database interaction and schema management
- **PostgreSQL** - Persistent data storage

### Frontend
- **React 19** - Component library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library

### Database Schema

**requests table:**
- `id` (PK) - Unique identifier
- `method` - HTTP method (GET, POST, etc.)
- `url` - Request URL
- `headers` - JSON stringified headers
- `body` - JSON stringified request body
- `response` - API response body
- `statusCode` - HTTP status code
- `responseTime` - Time in milliseconds
- `name` - Custom name for the request
- `timestamp` - When the request was made

## Troubleshooting

### Database Connection Error

If you see a connection error:

1. Verify PostgreSQL is running
2. Check credentials in `.env.local`
3. Ensure the database exists: `createdb restclient`
4. Check database port (default 5432)

### MikroORM Schema Sync Error

The app automatically syncs the schema on startup. If you need to manually reset:

1. Delete the existing database: `dropdb restclient`
2. Restart the application

### Response Not Showing

- Verify the URL is accessible from your network
- Check browser console for CORS errors
- Some APIs may have CORS restrictions

## Building for Production

```bash
pnpm build
pnpm start
```

Make sure to set environment variables in your production environment:
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`

## Performance Notes

- **Pagination** - Requests are paginated at 20 per page for performance
- **Response Formatting** - Large JSON responses are formatted client-side
- **Caching** - Each request is stored in the database for historical reference
- **Real-time Updates** - All operations are real-time without page reloads

## API Endpoints

- `POST /api/request` - Send an HTTP request
- `GET /api/history?page=1` - Get request history (paginated)
- `DELETE /api/history?id=1` - Delete a request from history
- `PUT /api/history` - Update request name

## Notes

- The application does not cache responses on the client
- All requests are logged to the database (can be disabled by removing DB save logic)
- Headers and bodies are stored as JSON strings for flexibility
- CORS policies apply - you may not be able to request from all domains
