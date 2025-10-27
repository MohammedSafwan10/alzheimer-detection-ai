import type { VercelRequest, VercelResponse } from '@vercel/node';

interface GeminiPayload {
  contents: Array<{
    role: string;
    parts: Array<{ text?: string; inline_data?: { data: string; mime_type: string } }>;
  }>;
  generationConfig?: Record<string, unknown>;
}

interface ProxyRequestBody {
  model?: string;
  payload: GeminiPayload;
}

const DEFAULT_MODEL = 'gemini-2.5-flash';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS headers for frontend communication
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const requestBody = req.body as ProxyRequestBody;

    if (!requestBody || !requestBody.payload) {
      console.error('Invalid request body:', requestBody);
      return res.status(400).json({ error: 'Invalid request body' });
    }

    // Get API key from environment variable (set in Vercel dashboard)
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error('GEMINI_API_KEY environment variable is not set');
      return res.status(500).json({ error: 'Server configuration error: Missing API key' });
    }

    const model = requestBody.model || DEFAULT_MODEL;
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    // Log the exact payload being sent
    console.log('=== GEMINI API REQUEST ===');
    console.log('Model:', model);
    console.log('URL:', geminiUrl);
    console.log('Has API Key:', !!apiKey);
    console.log('Payload:', JSON.stringify(requestBody.payload, null, 2));
    console.log('==========================');

    const response = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(requestBody.payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('=== GEMINI API ERROR ===');
      console.error('Status:', response.status, response.statusText);
      console.error('Error Response:', errorText);
      console.error('========================');
      return res.status(response.status).json({
        error: {
          message: `Gemini API error: ${response.statusText}`,
          details: errorText,
          status: response.status,
        },
      });
    }

    const data = await response.json();
    console.log('Gemini API success!');
    return res.status(200).json(data);
  } catch (error) {
    console.error('Server error:', error);
    return res.status(500).json({
      error: {
        message: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
    });
  }
}
