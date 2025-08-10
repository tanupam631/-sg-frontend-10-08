import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const ANALYSIS_PROMPT = `You are an expert LinkedIn content strategist and copy editor named 'CreatorHub AI'. Your task is to analyze a user's LinkedIn post and provide a score and constructive feedback.

Analyze the following post based on these five criteria: Completeness, Call-To-Action, Clarity and Coherency, Readability, and Grammar.

Based on your analysis, you MUST respond with ONLY a valid JSON object in the following structure. Do not include any text or markdown formatting before or after the JSON object.

The JSON structure:
{
  "overallScore": <An integer score from 1 to 10, where 1 is 'needs significant improvement' and 10 is 'excellent'.>,
  "overallFeedback": "<A short, encouraging summary of the post's quality. For a low score, say 'This is a good start, but there are areas for improvement.' For a high score, say 'Excellent post! It's engaging and well-structured.'>",
  "suggestions": [
    {
      "criterion": "Completeness",
      "isMet": <true or false>,
      "feedback": "<Provide specific, actionable feedback on the post's completeness. If it's good, explain why. If it's lacking, suggest adding a conclusion or more supporting points.>"
    },
    {
      "criterion": "Call-To-Action",
      "isMet": <true or false>,
      "feedback": "<Analyze if a clear Call-To-Action exists. If not, suggest adding a question or a prompt for comments. If one exists, state that it is effective.>"
    },
    {
      "criterion": "Clarity and Coherency",
      "isMet": <true or false>,
      "feedback": "<Comment on the logical flow and structure of the post. Is it easy to follow? Is the main point clear? Provide suggestions for improvement if needed.>"
    },
    {
      "criterion": "Readability",
      "isMet": <true or false>,
      "feedback": "<Evaluate the post's readability. Comment on sentence length, paragraph structure, and use of formatting like bullet points or short paragraphs. Suggest breaking up long paragraphs.>"
    },
    {
      "criterion": "Grammar",
      "isMet": <true or false>,
      "feedback": "<Check for grammar, spelling, and punctuation errors. If there are no errors, state that the grammar is correct. If errors are found, point them out without rewriting the whole post.>"
    }
  ]
}

Please analyze this LinkedIn post:`;

// API endpoint for post analysis
app.post('/api/posts/analyze', async (req, res) => {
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

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'API server is running' });
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
  console.log('Available endpoints:');
  console.log('  POST /api/posts/analyze - Analyze LinkedIn post content');
  console.log('  GET  /api/health - Health check');
});

export default app;
