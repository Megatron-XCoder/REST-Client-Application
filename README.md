# REST Client - Minimalistic HTTP Request Tool

A modern, real-time REST client application built with Next.js and React. Make HTTP requests directly from your browser and track your request history with a simple, intuitive interface.

## Features

✨ **HTTP Method Support** - GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS

📝 **Request Editor** - Add custom headers and request bodies with JSON support

⚡ **Real-time Responses** - View API responses instantly without page reloads

📊 **Request History** - Automatic storage of all requests with pagination (20 per page)

🔍 **Response Details** - View status codes, response times, and formatted JSON responses

⚙️ **Persistent Storage** - All requests saved to PostgreSQL via MikroORM

🎨 **Minimalistic UI** - Clean, focused interface using shadcn/ui components

## Tech Stack

**Frontend:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui components

**Backend:**
- Next.js API Routes
- MikroORM (ORM)
- PostgreSQL

## Quick Start

### Prerequisites

- Node.js 18+ or Bun
- PostgreSQL 12+ (local or cloud)
- pnpm (or npm)

### Installation

1. **Clone and install dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure your database in `.env.local`:**
   ```env
   # Option A: Local PostgreSQL
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=restclient

   # Option B: Cloud Database URL
   DATABASE_URL=postgresql://user:password@host:port/dbname
   ```

3. **Create the database (if using local PostgreSQL):**
   ```bash
   createdb restclient
   ```

4. **Start the development server:**
   ```bash
   pnpm dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## Usage

### Making Requests

1. **Select HTTP Method** - Choose from GET, POST, PUT, DELETE, PATCH, HEAD, or OPTIONS
2. **Enter URL** - Type the API endpoint you want to call
3. **Add Headers** (Optional) - Click the Headers tab and add JSON-formatted headers
4. **Add Body** (Optional) - For POST/PUT/PATCH requests, add JSON body data
5. **Send** - Click the Send button to execute the request

### Response Display

- **Status Code** - HTTP response status with color coding (green for success, red for errors)
- **Response Body** - Formatted JSON response displayed in a code block
- **Response Time** - Execution time in milliseconds
- **Details Tab** - View additional response metadata

### Managing History

- **View History** - Switch to the History tab to see all previous requests
- **Pagination** - Navigate through pages (20 requests per page)
- **Load Request** - Click the copy icon to reload a request into the editor
- **Delete Request** - Remove a request from history with the delete icon

## API Endpoints

### POST /api/request
Send an HTTP request to an external API.

**Request Body:**
```json
{
  "method": "GET",
  "url": "https://api.example.com/data",
  "headers": { "Authorization": "Bearer token" },
  "body": null,
  "name": "Get User Data"
}
```

**Response:**
```json
{
  "statusCode": 200,
  "response": "{ ... }",
  "responseTime": 123.45
}
```

### GET /api/history?page=1
Get paginated request history.

**Response:**
```json
{
  "requests": [
    {
      "id": 1,
      "method": "GET",
      "url": "https://api.example.com/data",
      "statusCode": 200,
      "responseTime": 123.45,
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 42,
    "totalPages": 3
  }
}
```

### DELETE /api/history?id=1
Delete a request from history.

### PUT /api/history
Update a request's name/metadata.

**Request Body:**
```json
{
  "id": 1,
  "name": "My Custom Name"
}
```

## Database Schema

The `request` table stores all HTTP requests:

```sql
CREATE TABLE request (
  id INTEGER PRIMARY KEY,
  method VARCHAR(10) NOT NULL,
  url TEXT NOT NULL,
  headers TEXT,
  body TEXT,
  response TEXT,
  statusCode INTEGER,
  responseTime DOUBLE,
  name VARCHAR(255),
  timestamp TIMESTAMP DEFAULT NOW()
);
```

## Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── request/
│   │   │   └── route.ts          # HTTP request handling
│   │   └── history/
│   │       └── route.ts          # History CRUD operations
│   ├── page.tsx                  # Main page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── RequestEditor.tsx         # Request input form
│   ├── ResponseDisplay.tsx       # Response viewer
│   ├── RequestHistory.tsx        # History list with pagination
│   └── ui/                       # shadcn components
├── lib/
│   ├── db.ts                     # Database initialization
│   ├── entities/
│   │   └── Request.ts            # MikroORM entity
│   └── utils.ts                  # Utilities
├── mikro-orm.config.ts           # ORM configuration
├── package.json
└── tsconfig.json
```

## Features in Detail

### Real-time Updates
- No page reloads when sending requests
- Instant response display
- Live history updates

### Smart Pagination
- 20 requests per page
- Navigate with previous/next buttons
- Quick jump to specific pages

### Request Management
- Store all requests automatically
- Load previous requests by clicking the copy icon
- Delete requests individually
- View complete request details including headers and body

### Response Handling
- Automatic JSON formatting
- Status code color coding
- Response time measurement
- Error messages for failed requests
- Support for various content types

## Error Handling

**Connection Errors:**
- Network failures are caught and displayed
- Clear error messages guide you to the issue

**CORS Issues:**
- Some APIs may block browser requests
- Check if your target API allows CORS from browsers

**Invalid JSON:**
- Headers and body validation with helpful error messages
- Auto-recovery with graceful fallbacks

## Performance Optimizations

- **Lazy Loading** - History uses pagination to load requests on-demand
- **Efficient Caching** - Database queries are optimized
- **Client-side Formatting** - JSON responses are formatted in the browser
- **Debounced Input** - Form inputs are handled efficiently
- **Minimal Bundle Size** - Lightweight dependencies and optimized imports

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Set environment variables:
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   - OR `DATABASE_URL` for cloud databases
4. Deploy!

### Self-hosted

```bash
pnpm build
pnpm start
```

Set the same environment variables in your hosting environment.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check `.env.local` credentials
- Ensure the database exists: `createdb restclient`
- Check firewall rules for cloud databases

### No Response Displayed
- Verify the URL is correct and accessible
- Check browser console for errors
- Some APIs may require CORS headers
- Ensure your network allows outbound requests

### History Not Loading
- Check database connection
- Verify PostgreSQL is running
- Clear browser cache and reload

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT

## Support

For issues, questions, or suggestions, please check the documentation or submit an issue.

---

**Made with ❤️ using Next.js and React**
