# Quick Start Guide - REST Client

Get up and running in 5 minutes!

## 1. Install Dependencies

```bash
pnpm install
```

## 2. Set Up Database

### Local PostgreSQL (Easiest)

If you have PostgreSQL installed locally:

```bash
# Create database
createdb restclient

# Update .env.local
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=restclient
```

### Cloud Database (Supabase, Railway, Render, etc.)

Add to `.env.local`:

```bash
DATABASE_URL=postgresql://user:password@host:port/dbname
```

## 3. Start the App

```bash
pnpm dev
```

Visit `http://localhost:3000`

## 4. Make Your First Request

1. **URL:** Enter `https://jsonplaceholder.typicode.com/posts/1`
2. **Method:** Select `GET`
3. **Click Send**

You should see the response immediately!

## 5. Try Other Examples

### POST Request
- **URL:** `https://jsonplaceholder.typicode.com/posts`
- **Method:** `POST`
- **Headers:** `{"Content-Type": "application/json"}`
- **Body:** `{"title": "My Post", "body": "Hello World", "userId": 1}`

### DELETE Request
- **URL:** `https://jsonplaceholder.typicode.com/posts/1`
- **Method:** `DELETE`

## Common Issues

### "Cannot connect to database"
- Verify PostgreSQL is running: `psql -U postgres`
- Check `.env.local` credentials
- Ensure database exists: `createdb restclient`

### "CORS error"
- This means the API blocks browser requests
- Try using a CORS proxy or check the API documentation
- Some APIs require specific headers

### "Empty history"
- History stores all requests
- Check database connection in the console
- Refresh the page

## Next Steps

- Read the full [README.md](./README.md)
- Check [SETUP.md](./SETUP.md) for detailed configuration
- Explore the History tab to manage requests
- Use the app to test your own APIs!

## Need Help?

- Check the console for error messages
- Verify your database connection
- Read the documentation files
- Check the API endpoints in README.md

---

**That's it! You're ready to make HTTP requests!** 🚀
