import { NextResponse } from "next/server";

const motivationalQuotes = [
  "Your body can stand almost anything. It's your mind you need to convince.",
  "The only bad workout is the one that didn't happen.",
  "Strength doesn't come from what you can do. It comes from overcoming the things you once thought you couldn't.",
  "Take care of your body. It's the only place you have to live.",
  "Success is the sum of small efforts repeated day in and day out.",
  "The pain you feel today will be the strength you feel tomorrow.",
  "Don't stop when you're tired. Stop when you're done.",
  "The only way to do great work is to love what you do.",
  "Believe you can and you're halfway there.",
  "Push yourself because no one else is going to do it for you.",
];

export async function GET() {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (apiKey) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: "You are a motivational fitness coach. Generate a short, inspiring fitness quote.",
            },
            {
              role: "user",
              content: "Give me a motivational fitness quote in one sentence.",
            },
          ],
          max_tokens: 50,
          temperature: 0.8,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const quote = data.choices[0].message.content.trim();
        return NextResponse.json({ quote });
      }
    }
  } catch (error) {
    console.error("Error fetching motivation quote:", error);
  }

  // Fallback to random quote
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
  return NextResponse.json({ quote: randomQuote });
}

