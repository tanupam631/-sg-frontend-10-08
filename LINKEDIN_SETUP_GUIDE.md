# LinkedIn Setup Guide

## Environment Variables

Create a `.env` file in your project root with the following variables:

```bash
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Supabase Configuration  
SUPABASE_URL=your_supabase_url_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here

# LinkedIn OAuth Configuration
LINKEDIN_CLIENT_ID=your_linkedin_client_id_here
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret_here
LINKEDIN_REDIRECT_URI=http://localhost:3001/api/auth/linkedin/callback
```

### Important Notes
- The `.env.local` file is already in `.gitignore` to prevent credentials from being committed
- Never commit API keys or secrets to version control
- For production, use proper environment variable management

## Step 2: LinkedIn Developer Console Configuration

### 1. Login to LinkedIn Developer Console
- Go to [LinkedIn Developer Console](https://www.linkedin.com/developers/)
- Sign in with your LinkedIn account

### 2. Configure OAuth 2.0 Settings
In your LinkedIn application settings:

**Authorized Redirect URLs:**
```
http://localhost:3000/api/auth/linkedin/callback
```

**OAuth 2.0 Scopes:**
- `profile` - Access to basic profile information
- `email` - Access to email address
- `openid` - OpenID Connect support
- `w_member_social` - Access to member social data

### 3. Verify Application Status
- Ensure your application is approved and active
- Check that OAuth 2.0 is enabled

## Step 3: Backend Implementation

### API Endpoints Added
The following endpoints have been added to `api-server.mjs`:

1. **GET `/api/auth/linkedin`**
   - Initiates OAuth 2.0 flow
   - Redirects user to LinkedIn authorization page

2. **GET `/api/auth/linkedin/callback`**
   - Handles OAuth callback from LinkedIn
   - Exchanges authorization code for access token
   - Fetches user profile data
   - Redirects to dashboard on success

### Backend Features
- Secure token exchange using client secret
- User profile data extraction
- Error handling and logging
- Redirect to frontend with success/error parameters

## Step 4: Frontend Integration

### Login Page Updates
- LinkedIn button now links to `/api/auth/linkedin`
- Button triggers OAuth flow when clicked
- User is redirected to LinkedIn for authorization

### Callback Handling
- After successful authentication, user is redirected to dashboard
- URL includes success parameters for frontend processing
- Error handling redirects back to login page

## Step 5: Testing the Implementation

### 1. Start Both Servers
```bash
npm run dev:full
```

This starts both:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### 2. Test LinkedIn Authentication
1. Navigate to http://localhost:3000/login
2. Click "Continue with LinkedIn" button
3. Complete LinkedIn authorization
4. Verify redirect to dashboard

### 3. Check Backend Logs
Monitor the backend console for:
- OAuth flow initiation
- Token exchange success
- User profile data retrieval
- Redirect completion

## Step 6: Security Considerations

### Current Implementation
- Client secret is stored securely in environment variables
- OAuth flow happens entirely on the backend
- Access tokens are not exposed to the frontend
- Proper error handling prevents information leakage

### Production Recommendations
- Use HTTPS for all OAuth endpoints
- Implement proper session management
- Add CSRF protection
- Store user data securely in database
- Implement proper JWT token handling

## Step 7: Troubleshooting

### Common Issues

**1. "Invalid redirect URI" error**
- Verify redirect URI in LinkedIn Developer Console matches exactly
- Check for trailing slashes or protocol mismatches

**2. "Client ID not found" error**
- Verify LINKEDIN_CLIENT_ID in .env.local
- Check that the application is active in LinkedIn Developer Console

**3. "Authorization code not received" error**
- Check that the OAuth flow is completing properly
- Verify callback URL is accessible

**4. "Token exchange failed" error**
- Verify LINKEDIN_CLIENT_SECRET in .env.local
- Check LinkedIn application status and permissions

### Debug Steps
1. Check backend console logs for detailed error messages
2. Verify environment variables are loaded correctly
3. Test OAuth endpoints with curl or Postman
4. Check LinkedIn Developer Console for application status

## Next Steps

### Immediate Improvements
1. **Database Integration**: Store user data in Supabase
2. **Session Management**: Implement proper user sessions
3. **Error Handling**: Add user-friendly error messages
4. **Profile Completion**: Allow users to complete their profile

### Future Enhancements
1. **LinkedIn API Integration**: Use access token for posting content
2. **Social Features**: Implement social sharing and engagement
3. **Analytics**: Track authentication success rates
4. **Multi-Provider**: Add other OAuth providers (Google, GitHub)

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review backend console logs
3. Verify LinkedIn Developer Console settings
4. Ensure all environment variables are set correctly

## Security Notes

⚠️ **IMPORTANT**: Never commit the `.env.local` file to version control. The file is already in `.gitignore`, but double-check that your credentials are not exposed.

The current implementation is secure for development and testing. For production deployment, ensure proper security measures are in place.

