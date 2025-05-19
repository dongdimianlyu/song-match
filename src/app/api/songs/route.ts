import { NextRequest, NextResponse } from 'next/server';
import { OpenAI } from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required.' }, { status: 400 });
    }

    const systemPrompt = `You are a music expert. Given a description or reference song, return a numbered list of 10 songs that match the description. Only return the song title and artist, no extra commentary.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    const text = completion.choices[0]?.message?.content || '';
    // Parse the response into an array of songs
    const songs = text
      .split('\n')
      .map(line => line.replace(/^\d+\.\s*/, '').trim())
      .filter(Boolean);

    return NextResponse.json({ songs });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch songs.' }, { status: 500 });
  }
} 