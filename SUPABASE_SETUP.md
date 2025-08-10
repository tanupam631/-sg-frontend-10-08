# Supabase Setup Guide for Supergrow.ai

This guide will help you connect your React project to Supabase for authentication, database, and real-time features.

## Prerequisites

- A Supabase account (sign up at [supabase.com](https://supabase.com))
- Node.js and npm installed

## Step 1: Create a Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Click "New Project"
3. Choose your organization
4. Enter project name: `supergrow-ai`
5. Enter a strong database password
6. Choose a region close to your users
7. Click "Create new project"

## Step 2: Get Your Project Credentials

1. In your Supabase project dashboard, go to Settings > API
2. Copy your project URL and anon public key
3. Create a `.env` file in your project root:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_ENVIRONMENT=development
```

## Step 3: Set Up Database Schema

1. In your Supabase dashboard, go to SQL Editor
2. Copy and paste the contents of `supabase-schema.sql`
3. Click "Run" to execute the SQL commands

This will create:
- `newsletter_subscribers` table for email subscriptions
- `profiles` table for user data (extends auth.users)
- `user_content` table for storing AI-generated content
- `analytics` table for tracking user events
- Row Level Security (RLS) policies
- Automatic triggers and functions

## Step 4: Configure Authentication

1. In Supabase Dashboard, go to Authentication > Settings
2. Configure your site URL:
   - Site URL: `http://localhost:5173` (for development)
   - Additional redirect URLs: `http://localhost:5173/**`

### Enable OAuth Providers (Optional)

For Google OAuth:
1. Go to Authentication > Providers
2. Enable Google provider
3. Add your Google OAuth credentials
4. Set authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`

## Step 5: Test the Connection

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open `http://localhost:5173`
3. Try the following features:
   - Newsletter subscription (should save to database)
   - User registration/login
   - Plan selection (free plan should update user profile)

## Features Implemented

### 🔐 Authentication
- Email/password signup and signin
- Google OAuth (if configured)
- Password reset functionality
- Automatic user profile creation
- Session management

### 📧 Newsletter Subscription
- Email collection with duplicate prevention
- Real-time subscriber count
- Source tracking
- Unsubscribe functionality

### 💳 Subscription Management
- Plan selection (Free, Pro, Business)
- User subscription status tracking
- Plan upgrade/downgrade support
- Payment integration ready (Stripe placeholder)

### 📊 Analytics
- User event tracking
- Content analytics
- Subscription analytics
- Custom event logging

### 🗄️ Data Storage
- User profiles
- Content management (posts, carousels)
- Scheduled content
- User preferences

## Database Tables

### `newsletter_subscribers`
Stores email newsletter subscriptions
- Email validation and duplicate prevention
- Source tracking (website, social media, etc.)
- Active/inactive status management

### `profiles`
Extended user profiles (linked to auth.users)
- Personal information
- Subscription plan and status
- Stripe customer ID for payments
- Avatar and preferences

### `user_content`
User-generated and AI-generated content
- Posts and carousels
- Draft, scheduled, and published states
- Content metadata and settings

### `analytics`
User activity and engagement tracking
- Event-based analytics
- Custom event data
- Performance metrics

## Security Features

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Secure authentication flows
- SQL injection protection
- API rate limiting (Supabase built-in)

## Next Steps

1. **Payment Integration**: Add Stripe for paid subscriptions
2. **Email Service**: Integrate with SendGrid or similar for newsletters
3. **Content Generation**: Add AI APIs for content creation
4. **Real-time Features**: Add live notifications and updates
5. **Mobile App**: Use the same Supabase backend for mobile apps

## Troubleshooting

### Common Issues

1. **"Missing environment variables" error**
   - Check your `.env` file is in the project root
   - Ensure variables start with `VITE_`
   - Restart your development server

2. **Database connection errors**
   - Verify your project URL and anon key
   - Check if your IP is allowed (Supabase > Settings > Database)
   - Ensure database is not paused

3. **Authentication not working**
   - Check site URL configuration in Supabase
   - Verify email templates are enabled
   - Check browser console for errors

4. **RLS policy errors**
   - Ensure user is authenticated before database operations
   - Check if policies are correctly set up
   - Review Supabase logs for policy violations

### Getting Help

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Community](https://github.com/supabase/supabase/discussions)
- [React + Supabase Guide](https://supabase.com/docs/guides/getting-started/tutorials/with-react)

## Production Deployment

When deploying to production:

1. Update environment variables with production Supabase URL
2. Configure production site URLs in Supabase
3. Set up proper CORS policies
4. Enable Supabase backups
5. Monitor database performance and usage
6. Set up error tracking (Sentry, etc.)

---

Your Supergrow.ai project is now connected to Supabase! 🚀

