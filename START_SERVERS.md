# 🚀 How to Start the CreatorHub Application

## Quick Start (Recommended)

**Start both frontend and backend together:**
```bash
npm run dev:full
```

This will start:
- Frontend (Vite) on http://localhost:5173
- Backend API on http://localhost:3001

## Manual Start (Alternative)

**Terminal 1 - Start API Server:**
```bash
npm run api
```

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```

## Testing the Compose Post Feature

1. **Access the application:** http://localhost:5173
2. **Log in or sign up** with your account
3. **Navigate to dashboard** (should auto-redirect after login)
4. **Click "Compose Post"** in the sidebar
5. **Write your LinkedIn content** in the editor
6. **Click "Check Score"** to analyze your post
7. **Review the AI feedback** and improve your content

## Troubleshooting

**If you get "Failed to analyze post" error:**

1. ✅ **Check API server is running:** http://localhost:3001/api/health
2. ✅ **Verify both servers are running** (frontend + backend)
3. ✅ **Check browser console** for detailed error messages
4. ✅ **Restart both servers** if needed

**Quick Health Check:**
```bash
node test-api.mjs
```

This will test the API connection and verify OpenAI integration is working.

## Success Indicators

- ✅ Frontend loads at http://localhost:5173
- ✅ API health check returns: `{"status":"OK","message":"API server is running"}`
- ✅ Compose Post page loads without errors
- ✅ Check Score button triggers analysis and shows results

## Need Help?

If you're still getting errors:
1. Check the terminal output for error messages
2. Verify your OpenAI API key is valid
3. Make sure both servers are running
4. Try restarting with `npm run dev:full`

