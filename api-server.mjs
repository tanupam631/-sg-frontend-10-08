import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Initialize Supabase client
const supabase = createClient(
  process.env.VITE_SUPABASE_URL || '',
  process.env.VITE_SUPABASE_ANON_KEY || ''
);

const ANALYSIS_PROMPT = `You are an expert LinkedIn content strategist and copy editor named 'CreatorHub AI'. Your task is to analyze a user's LinkedIn post and provide a score and highly specific, constructive feedback.

Analyze the following post based on these five criteria: Completeness, Call-To-Action, Clarity and Coherency, Easy to Read, and Grammar.

You MUST respond with ONLY a valid JSON object. Do not include any text before or after the JSON. For each criterion's feedback, be specific and reference the user's content.

The JSON structure:
{
  "overallScore": <An integer score from 1 to 10>,
  "overallFeedback": "<A short, encouraging summary of the post's quality.>",
  "suggestions": [
    {
      "criterion": "Completeness",
      "isMet": <true or false>,
      "feedback": "<Critique the post's completeness. If it's missing a conclusion, state that and suggest what the conclusion could be about, based on the post's topic.>"
    },
    {
      "criterion": "Call-To-Action",
      "isMet": <true or false>,
      "feedback": "<Analyze for a clear Call-To-Action. If one is missing, suggest a specific, relevant question for the audience based on the post's content.>"
    },
    {
      "criterion": "Clarity and Coherency",
      "isMet": <true or false>,
      "feedback": "<Comment on the logical flow. If it's confusing, point out which specific part is unclear and suggest how to rephrase it.>"
    },
    {
      "criterion": "Easy to Read",
      "isMet": <true or false>,
      "feedback": "<Evaluate readability. If paragraphs are too long, mention it and suggest breaking them up. If sentences are complex, advise simplifying them. Be specific.>"
    },
    {
      "criterion": "Grammar",
      "isMet": <true or false>,
      "feedback": "<Check for grammar and spelling. If errors exist, point out an example of an error found in the text. If it's clean, confirm that grammar is excellent.>"
    }
  ]
}

Please analyze this LinkedIn post:`;

// API endpoint for post analysis
app.post('/api/posts/analyze', async (req, res) => {
  console.log('[SUCCESS] API endpoint /api/posts/analyze was hit at:', new Date().toISOString());
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ 
        error: 'Content is required',
        message: 'Please provide content to analyze'
      });
    }

    if (typeof content !== 'string') {
      return res.status(400).json({ 
        error: 'Invalid content type',
        message: 'Content must be a string'
      });
    }

    // Validate content length
    if (content.length > 3000) {
      return res.status(400).json({ 
        error: 'Content too long',
        message: 'LinkedIn posts should be under 3000 characters.'
      });
    }

    if (content.length < 10) {
      return res.status(400).json({ 
        error: 'Content too short',
        message: 'Please write at least 10 characters.'
      });
    }

    console.log('Analyzing post of length:', content.length);
    console.log('Request body received:', { contentLength: content.length, contentPreview: content.substring(0, 100) + '...' });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: ANALYSIS_PROMPT
        },
        {
          role: 'user',
          content: content
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
      throw new Error('No response received from OpenAI');
    }

    console.log('OpenAI response received');

    // Parse the JSON response
    let analysisResult;
    
    try {
      // Clean the response in case there's any markdown formatting
      const cleanedResponse = response
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();
      
      analysisResult = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', response);
      throw new Error('Failed to parse analysis result. Please try again.');
    }

    // Validate the response structure
    if (!isValidAnalysisResult(analysisResult)) {
      console.error('Invalid analysis result structure:', analysisResult);
      throw new Error('Received invalid analysis format. Please try again.');
    }

    console.log('Analysis completed successfully');
    res.json(analysisResult);

  } catch (error) {
    console.error('Error in post analysis:', error);
    
    if (error.code === 'insufficient_quota') {
      return res.status(400).json({
        error: 'API quota exceeded',
        message: 'OpenAI API quota has been exceeded. Please try again later.'
      });
    }

    if (error.code === 'rate_limit_exceeded') {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please wait a moment and try again.'
      });
    }
    
    res.status(500).json({ 
      error: 'Analysis failed',
      message: error.message || 'Something went wrong while analyzing your post'
    });
  }
});

// API endpoint for fixing specific issues in posts
app.post('/api/posts/fix', async (req, res) => {
  try {
    const { content, issueToFix } = req.body;

    if (!content || !issueToFix) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        message: 'Both content and issueToFix are required'
      });
    }

    if (typeof content !== 'string' || typeof issueToFix !== 'string') {
      return res.status(400).json({ 
        error: 'Invalid field types',
        message: 'Content and issueToFix must be strings'
      });
    }

    // Validate content length
    if (content.length > 3000) {
      return res.status(400).json({ 
        error: 'Content too long',
        message: 'LinkedIn posts should be under 3000 characters.'
      });
    }

    console.log('Fixing issue:', issueToFix, 'for post of length:', content.length);

    const FIX_PROMPT = `You are an expert copy editor. Your task is to revise a given LinkedIn post to fix one specific problem while keeping the original intent and tone intact.

The specific issue to fix is: **${issueToFix}**

Here is the original post:
"""
${content}
"""

Rewrite the entire post to solve the specified issue.
- If the issue is 'Call-To-Action', add a relevant and engaging question or directive at the end.
- If the issue is 'Easy to Read', break down long paragraphs, shorten complex sentences, and improve formatting.
- If the issue is 'Completeness', add a logical introduction or a concluding summary.
- If the issue is 'Grammar', correct all spelling and grammatical errors throughout the text.
- If the issue is 'Clarity and Coherency', restructure sentences or paragraphs for a better logical flow.

You MUST respond with ONLY the full, rewritten post text as a single string. Do not include any commentary, explanations, or any other text outside of the revised post.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: FIX_PROMPT
        }
      ],
      temperature: 0.3,
      max_tokens: 2000,
      top_p: 1,
      frequency_penalty: 0,
      presence_penalty: 0
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
      throw new Error('No response received from OpenAI');
    }

    console.log('Fix completed successfully');
    res.json({ rewrittenPost: response.trim() });

  } catch (error) {
    console.error('Error in post fix:', error);
    
    if (error.code === 'insufficient_quota') {
      return res.status(400).json({
        error: 'API quota exceeded',
        message: 'OpenAI API quota has been exceeded. Please try again later.'
      });
    }

    if (error.code === 'rate_limit_exceeded') {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please wait a moment and try again.'
      });
    }
    
    res.status(500).json({ 
      error: 'Fix failed',
      message: error.message || 'Something went wrong while fixing your post'
    });
  }
});

// Helper function to validate analysis result
function isValidAnalysisResult(result) {
  return (
    result &&
    typeof result.overallScore === 'number' &&
    result.overallScore >= 1 &&
    result.overallScore <= 10 &&
    typeof result.overallFeedback === 'string' &&
    Array.isArray(result.suggestions) &&
    result.suggestions.length === 5 &&
    result.suggestions.every((suggestion) =>
      suggestion &&
      typeof suggestion.criterion === 'string' &&
      typeof suggestion.isMet === 'boolean' &&
      typeof suggestion.feedback === 'string'
    )
  );
}

// LinkedIn OAuth 2.0 Authentication Endpoints

// Initial redirect to LinkedIn authorization
app.get('/api/auth/linkedin', (req, res) => {
  try {
    const clientId = process.env.LINKEDIN_CLIENT_ID || '86f72zfw2glk84';
    const redirectUri = process.env.LINKEDIN_REDIRECT_URI || 'http://localhost:3001/api/auth/linkedin/callback';
    
    // LinkedIn OAuth 2.0 authorization URL
    const authUrl = `https://www.linkedin.com/oauth/v2/authorization?` +
      `response_type=code&` +
      `client_id=${encodeURIComponent(clientId)}&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `scope=${encodeURIComponent('profile email openid w_member_social')}&` +
      `state=${encodeURIComponent(Date.now().toString())}`;
    
    console.log('Redirecting to LinkedIn authorization:', authUrl);
    res.redirect(authUrl);
  } catch (error) {
    console.error('Error in LinkedIn auth redirect:', error);
    res.status(500).json({ error: 'Failed to initiate LinkedIn authentication' });
  }
});

// LinkedIn OAuth callback handler
app.get('/api/auth/linkedin/callback', async (req, res) => {
  try {
    const { code, state } = req.query;
    
    if (!code) {
      console.error('No authorization code received from LinkedIn');
      return res.status(400).json({ error: 'Authorization code not received' });
    }
    
    console.log('Received authorization code from LinkedIn');
    
    // Exchange authorization code for access token
    const tokenResponse = await fetch('https://www.linkedin.com/oauth/v2/accessToken', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        client_id: process.env.LINKEDIN_CLIENT_ID || '86f72zfw2glk84',
        client_secret: process.env.LINKEDIN_CLIENT_SECRET || 'WPL_AP1.3MB9hzUXTIFoWQXx',
        redirect_uri: process.env.LINKEDIN_REDIRECT_URI || 'http://localhost:3001/api/auth/linkedin/callback',
      }),
    });
    
    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error('LinkedIn token exchange failed:', errorText);
      throw new Error(`LinkedIn token exchange failed: ${tokenResponse.status}`);
    }
    
    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;
    
    if (!accessToken) {
      throw new Error('No access token received from LinkedIn');
    }
    
    console.log('Successfully obtained access token from LinkedIn');
    
    // Fetch user profile from LinkedIn
    const profileResponse = await fetch('https://api.linkedin.com/v2/me', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'X-Restli-Protocol-Version': '2.0.0',
      },
    });
    
    if (!profileResponse.ok) {
      const errorText = await profileResponse.text();
      console.error('LinkedIn profile fetch failed:', errorText);
      throw new Error(`LinkedIn profile fetch failed: ${profileResponse.status}`);
    }
    
    const profileData = await profileResponse.json();
    
    // Fetch email address (requires additional permission)
    let email = '';
    try {
      const emailResponse = await fetch('https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'X-Restli-Protocol-Version': '2.0.0',
        },
      });
      
      if (emailResponse.ok) {
        const emailData = await emailResponse.json();
        if (emailData.elements && emailData.elements[0] && emailData.elements[0]['handle~']) {
          email = emailData.elements[0]['handle~'].emailAddress;
        }
      }
    } catch (emailError) {
      console.warn('Could not fetch email from LinkedIn:', emailError);
    }
    
    // Prepare user data
    const userData = {
      id: profileData.id,
      firstName: profileData.localizedFirstName || profileData.firstName,
      lastName: profileData.localizedLastName || profileData.lastName,
      email: email,
      profilePicture: profileData.profilePicture ? profileData.profilePicture['displayImage~']?.elements?.[0]?.identifiers?.[0]?.identifier : null,
      linkedinId: profileData.id,
      accessToken: accessToken, // Store for future API calls
    };
    
    console.log('LinkedIn user data:', { ...userData, accessToken: '[REDACTED]' });
    
    // 1. Check if user exists in your database
    let { data: existingUser, error: userError } = await supabase
      .from('profiles')
      .select('*')
      .eq('email', userData.email)
      .single();

    if (userError && userError.code !== 'PGRST116') {
      console.error('Error checking user existence:', userError);
      const errorRedirectUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/login?error=database_error`;
      res.redirect(errorRedirectUrl);
      return;
    }

    let userId;
    
    if (!existingUser) {
      // 2. Create new user if they don't exist
      console.log('Creating new user with LinkedIn data:', { name: userData.firstName, email: userData.email });
      
      const { data: newUser, error: createError } = await supabase
        .from('profiles')
        .insert([
          {
            email: userData.email,
            full_name: `${userData.firstName} ${userData.lastName}`,
            avatar_url: userData.profilePicture,
            linkedin_id: userData.linkedinId,
            updated_at: new Date().toISOString()
          }
        ])
        .select()
        .single();

      if (createError) {
        console.error('Error creating new user:', createError);
        const errorRedirectUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/login?error=user_creation_failed`;
        res.redirect(errorRedirectUrl);
        return;
      }
      
      userId = newUser.id;
      console.log('New user created successfully:', userId);
    } else {
      // User already exists, update their LinkedIn info
      userId = existingUser.id;
      console.log('Existing user found:', userId);
      
      // Update LinkedIn-specific fields
      const { error: updateError } = await supabase
        .from('profiles')
        .update({
          linkedin_id: userData.linkedinId,
          avatar_url: userData.profilePicture,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (updateError) {
        console.error('Error updating user LinkedIn info:', updateError);
        // Don't fail the login for this, just log it
      }
    }

    // 3. Create session and redirect to dashboard
    // For now, we'll redirect to dashboard and let the frontend handle auth state
    // In a production app, you might want to create a JWT or session token here
    const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3001'}/dashboard?linkedin_auth=success&user_id=${userId}`;
    
    console.log('Redirecting to dashboard:', redirectUrl);
    res.redirect(redirectUrl);
    
  } catch (error) {
    console.error('Error in LinkedIn OAuth callback:', error);
    
    // Redirect to login page with error
    const errorRedirectUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/login?error=linkedin_auth_failed`;
    res.redirect(errorRedirectUrl);
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API server is running' });
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
  console.log('Available endpoints:');
  console.log('  POST /api/posts/analyze - Analyze LinkedIn post content');
  console.log('  POST /api/posts/fix - Fix specific issues in LinkedIn posts');
  console.log('  GET  /api/auth/linkedin - Initiate LinkedIn OAuth authentication');
  console.log('  GET  /api/auth/linkedin/callback - LinkedIn OAuth callback handler');
  console.log('  GET  /api/health - Health check');
});

export default app;
