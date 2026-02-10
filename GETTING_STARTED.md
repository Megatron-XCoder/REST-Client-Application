# Getting Started with REST Client

Welcome! This guide will help you get up and running quickly.

## 📋 Pre-Flight Checklist

Before you start, make sure you have:
- [ ] Node.js 18+ installed
- [ ] PostgreSQL 12+ installed (or access to cloud database)
- [ ] pnpm installed (or npm)
- [ ] A text editor or IDE

**Check your versions:**
```bash
node --version      # Should be 18+
npm --version       # Or check pnpm --version
psql --version      # If using local PostgreSQL
```

---

## 🚀 5-Minute Quick Start

### Step 1: Install Dependencies (1 minute)
```bash
pnpm install
```

### Step 2: Set Up Database (2 minutes)

#### If Using Local PostgreSQL:
```bash
# Create the database
createdb restclient

# Create .env.local file with:
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=restclient
```

#### If Using Cloud Database (Supabase, Railway, etc.):
```bash
# Create .env.local file with:
DATABASE_URL=postgresql://user:password@host:port/dbname
```

### Step 3: Start the App (1 minute)
```bash
pnpm dev
```

### Step 4: Open in Browser (1 minute)
- Visit `http://localhost:3000`
- You should see the REST Client interface

### Step 5: Make Your First Request (1 minute)
1. Select **GET** from the dropdown
2. Enter URL: `https://jsonplaceholder.typicode.com/posts/1`
3. Click **Send**
4. Watch the response appear instantly! ✨

---

## 🎯 Common Setup Scenarios

### Scenario 1: Local PostgreSQL on Mac

```bash
# Install PostgreSQL (if not already installed)
brew install postgresql

# Start PostgreSQL
brew services start postgresql

# Create database
createdb restclient

# Create .env.local
echo "DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=restclient" > .env.local

# Start app
pnpm dev
```

### Scenario 2: Local PostgreSQL on Windows

```bash
# Start PostgreSQL Service
# (Usually starts automatically)

# Create database using pgAdmin or command line
createdb -U postgres restclient

# Create .env.local with your PostgreSQL credentials
# (Use Notepad or your editor)

# Start app
pnpm dev
```

### Scenario 3: Docker PostgreSQL

```bash
# Run PostgreSQL in Docker
docker run --name restclient-db \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=restclient \
  -p 5432:5432 \
  -d postgres:15

# Create .env.local
echo "DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=restclient" > .env.local

# Start app
pnpm dev
```

### Scenario 4: Cloud Database (Supabase)

```bash
# 1. Create Supabase project at https://supabase.com
# 2. Get connection string from project settings
# 3. Create .env.local
echo "DATABASE_URL=your_connection_string_here" > .env.local

# 4. Start app
pnpm dev
```

### Scenario 5: Cloud Database (Railway)

```bash
# 1. Create Railway project at https://railway.app
# 2. Add PostgreSQL plugin
# 3. Get DATABASE_URL from variables
# 4. Create .env.local
echo "DATABASE_URL=your_connection_string_here" > .env.local

# 5. Start app
pnpm dev
```

---

## ✅ Verify Installation

After starting the app, check:

- [ ] App loads at `http://localhost:3000`
- [ ] No error messages in console
- [ ] Request editor is visible
- [ ] History tab works
- [ ] Can make GET request successfully
- [ ] Response displays without errors

### Test Request
```
Method: GET
URL: https://jsonplaceholder.typicode.com/posts/1
Expected Response: JSON post object
```

---

## 🔧 Troubleshooting Setup

### Error: "Cannot connect to database"

**Solution:**
```bash
# Check PostgreSQL is running
psql -U postgres -c "SELECT 1"

# Verify .env.local exists and is correct
cat .env.local

# Check database exists
psql -U postgres -c "\l" | grep restclient

# If database doesn't exist, create it:
createdb restclient
```

### Error: "Cannot find module '@mikro-orm/core'"

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Error: "NODE_ENV is not set"

**Solution:**
- On Mac/Linux: Automatically handled
- On Windows: May need `set NODE_ENV=development` before `pnpm dev`

### Error: ".env.local not found"

**Solution:**
```bash
# Create .env.local with your database config
# See "Set Up Database" section above
```

### App starts but can't make requests

**Solution:**
1. Check database connection: `psql -U postgres -d restclient -c "SELECT * FROM request;"`
2. Check browser console for errors
3. Verify target API is accessible
4. Check for CORS errors (some APIs block browser requests)

---

## 📚 Next Steps After Setup

### 1. Explore the Interface
- Click on "History" tab to see request storage
- Send different HTTP methods (GET, POST, etc.)
- Try adding custom headers
- Test request body with POST

### 2. Test Different APIs
```
GET: https://jsonplaceholder.typicode.com/posts/1
POST: https://jsonplaceholder.typicode.com/posts
PUT: https://jsonplaceholder.typicode.com/posts/1
DELETE: https://jsonplaceholder.typicode.com/posts/1
```

### 3. Read Documentation
- **QUICKSTART.md** - 5-minute overview
- **README.md** - Complete features
- **SETUP.md** - Detailed configuration
- **IMPLEMENTATION.md** - Technical details

### 4. Customize
- Modify colors in `app/globals.css`
- Add new HTTP methods in `components/RequestEditor.tsx`
- Extend history features in `components/RequestHistory.tsx`

---

## 🎯 Key Features to Try

### Request Editor
- [ ] Change HTTP method
- [ ] Enter different URLs
- [ ] Add custom headers (JSON format)
- [ ] Add request body (JSON format)
- [ ] Send request and see response

### Response Display
- [ ] Check status code color coding
- [ ] View formatted JSON response
- [ ] Check response time
- [ ] View response details tab

### History Management
- [ ] See stored requests in history
- [ ] Click request to load it
- [ ] Delete request from history
- [ ] Navigate pagination pages
- [ ] View request metadata

---

## 📖 Documentation Guide

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **QUICKSTART.md** | Quick 5-min setup | 5 min |
| **SETUP.md** | Detailed configuration | 15 min |
| **README.md** | Complete documentation | 15 min |
| **IMPLEMENTATION.md** | Technical deep-dive | 20 min |
| **PROJECT_SUMMARY.md** | Feature overview | 10 min |
| **DOCS_INDEX.md** | Documentation navigation | 5 min |
| **GETTING_STARTED.md** | This file | 10 min |

---

## 🚀 Ready to Deploy?

### Local Testing Complete?
- [ ] Make GET requests
- [ ] Make POST requests
- [ ] View history
- [ ] Delete requests
- [ ] All features work

### Ready for Production?

**Build:**
```bash
pnpm build
pnpm start
```

**Deploy to Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

**Docker:**
```bash
docker build -t rest-client .
docker run -e DATABASE_URL=... -p 3000:3000 rest-client
```

---

## 💡 Tips & Tricks

### Using Public APIs
- **JSONPlaceholder** - Free, public test API
- **GitHub API** - `https://api.github.com`
- **OpenWeather** - Requires API key
- **Postman Echo** - `https://postman-echo.com`

### Common Headers
```json
{
  "Authorization": "Bearer YOUR_TOKEN",
  "Content-Type": "application/json",
  "X-API-Key": "your-api-key"
}
```

### Keyboard Shortcuts
- **Tab** - Navigate between fields
- **Enter** - Send request (in URL field)
- **Ctrl+A** - Select all in textarea

---

## 🆘 When Things Go Wrong

### Quick Fix Checklist
1. **Restart dev server**: `Ctrl+C`, then `pnpm dev`
2. **Check database**: `psql -U postgres -d restclient`
3. **Clear cache**: Delete `.next` folder
4. **Reinstall deps**: `rm -rf node_modules && pnpm install`
5. **Check logs**: Look at terminal output and browser console

### Get Help
- Check **[QUICKSTART.md](./QUICKSTART.md)** - Common issues
- Read **[README.md](./README.md)** - Troubleshooting section
- Check **[DOCS_INDEX.md](./DOCS_INDEX.md)** - Find relevant docs

---

## 📊 System Requirements

### Minimum
- Node.js 18+
- PostgreSQL 12+ (or cloud database)
- 500MB disk space
- 512MB RAM

### Recommended
- Node.js 20+
- PostgreSQL 14+
- 1GB disk space
- 2GB RAM

### Browsers
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 🎉 You're All Set!

Congratulations! You now have a fully functional REST Client running. 

### What You Can Do:
✅ Make HTTP requests (GET, POST, PUT, DELETE, etc.)  
✅ View formatted responses in real-time  
✅ Store request history with pagination  
✅ Load previous requests  
✅ Add custom headers and bodies  
✅ Track response times and status codes  

### Next Steps:
1. Explore different APIs
2. Test various HTTP methods
3. Read the documentation for features
4. Deploy to production when ready

---

## 📞 Quick Reference

### Essential Commands
```bash
pnpm install       # Install dependencies
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Check code quality
```

### Database Commands
```bash
createdb restclient       # Create database
dropdb restclient         # Delete database
psql -U postgres          # Connect to PostgreSQL
```

### Quick Setup
```bash
# 1. Install
pnpm install

# 2. Setup .env.local with DB credentials
echo "DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=restclient" > .env.local

# 3. Create database
createdb restclient

# 4. Start
pnpm dev

# 5. Open browser
# Visit http://localhost:3000
```

---

## 🚀 Happy Testing!

Your REST Client is ready to use. Start making requests and tracking your API interactions!

**Need help?** Check the documentation files listed above.

**Found a bug?** Check the troubleshooting sections in the documentation.

**Want to extend?** Read IMPLEMENTATION.md for technical details.

---

**Enjoy! 🎉**
