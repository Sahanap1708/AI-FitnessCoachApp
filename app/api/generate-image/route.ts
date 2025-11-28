import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt } = body;
    
    console.log("Image generation request received:", { prompt: prompt?.substring(0, 50) });
    
    if (!prompt) {
      console.error("No prompt provided");
      return NextResponse.json(
        { error: "Prompt is required", imageUrl: null },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      console.warn("OpenAI API key not found");
      // Return a relevant placeholder based on prompt content
      const promptLower = prompt.toLowerCase();
      let fallbackUrl = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop";
      
      // Match specific food items in the prompt
      if (promptLower.includes("oatmeal") || promptLower.includes("porridge")) {
        fallbackUrl = "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=300&fit=crop";
      } else if (promptLower.includes("egg") && !promptLower.includes("vegetable")) {
        fallbackUrl = "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop";
      } else if (promptLower.includes("yogurt") || promptLower.includes("greek yogurt")) {
        fallbackUrl = "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop";
      } else if (promptLower.includes("smoothie")) {
        fallbackUrl = "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop";
      } else if (promptLower.includes("salad")) {
        if (promptLower.includes("chicken")) {
          fallbackUrl = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop";
        } else {
          fallbackUrl = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
        }
      } else if (promptLower.includes("quinoa")) {
        fallbackUrl = "https://images.unsplash.com/photo-1512058564366-18510b2e7de6?w=400&h=300&fit=crop";
      } else if (promptLower.includes("chicken") && !promptLower.includes("salad")) {
        fallbackUrl = "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop";
      } else if (promptLower.includes("salmon") || promptLower.includes("fish")) {
        fallbackUrl = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
      } else if (promptLower.includes("tofu")) {
        fallbackUrl = "https://images.unsplash.com/photo-1611765083444-a3ce30f1c885?w=400&h=300&fit=crop";
      } else if (promptLower.includes("curry")) {
        fallbackUrl = "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop";
      } else if (promptLower.includes("rice") && !promptLower.includes("quinoa")) {
        fallbackUrl = "https://images.unsplash.com/photo-1516684669130-de6e7ce14b26?w=400&h=300&fit=crop";
      } else if (promptLower.includes("nuts") || promptLower.includes("almond")) {
        fallbackUrl = "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop";
      } else if (promptLower.includes("apple") || (promptLower.includes("fruit") && !promptLower.includes("smoothie"))) {
        fallbackUrl = "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=400&h=300&fit=crop";
      } else if (promptLower.includes("roasted") && promptLower.includes("vegetable")) {
        fallbackUrl = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
      } else if (promptLower.includes("stir-fried") || promptLower.includes("stir fried")) {
        fallbackUrl = "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop";
      } else if (promptLower.includes("hummus")) {
        fallbackUrl = "https://images.unsplash.com/photo-1571155329549-32b8198be827?w=400&h=300&fit=crop";
      } else if (promptLower.includes("pita") || promptLower.includes("bread")) {
        fallbackUrl = "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop";
      } else if (promptLower.includes("baked") || promptLower.includes("grilled")) {
        if (promptLower.includes("salmon") || promptLower.includes("fish")) {
          fallbackUrl = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
        } else if (promptLower.includes("chicken")) {
          fallbackUrl = "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop";
        } else {
          fallbackUrl = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
        }
      } else if (promptLower.includes("vegetable") && !promptLower.includes("roasted") && !promptLower.includes("stir")) {
        fallbackUrl = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
      } else if (promptLower.includes("sweet potato") || promptLower.includes("potato")) {
        fallbackUrl = "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop";
      } else if (promptLower.includes("broccoli")) {
        fallbackUrl = "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=400&h=300&fit=crop";
      } else if (promptLower.includes("pasta") || promptLower.includes("spaghetti")) {
        fallbackUrl = "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop";
      } else if (promptLower.includes("soup")) {
        fallbackUrl = "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop";
      } else if (promptLower.includes("dinner") || (promptLower.includes("professional food photography") && !fallbackUrl.includes("unsplash"))) {
        // Better dinner fallback
        fallbackUrl = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop";
      }
      
      return NextResponse.json({
        imageUrl: fallbackUrl,
        message: "Using placeholder image. Add OPENAI_API_KEY for AI-generated images.",
      });
    }

    console.log("Calling OpenAI API...");
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt: prompt,
        n: 1,
        size: "1024x1024",
        quality: "standard",
      }),
    });

    const responseText = await response.text();
    console.log("OpenAI API response status:", response.status);

    if (!response.ok) {
      console.error("OpenAI API error:", responseText);
      // Try to parse error for better message
      let errorMessage = "Failed to generate image";
      try {
        const errorData = JSON.parse(responseText);
        errorMessage = errorData.error?.message || errorMessage;
      } catch (e) {
        // Keep default message
      }
      
      // Return a relevant placeholder based on prompt
      let fallbackUrl = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop";
      const promptLower = prompt.toLowerCase();
      
      if (promptLower.includes("breakfast") || promptLower.includes("oatmeal") || promptLower.includes("eggs")) {
        fallbackUrl = "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop";
      } else if (promptLower.includes("lunch") || promptLower.includes("salad") || promptLower.includes("quinoa")) {
        fallbackUrl = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop";
      } else if (promptLower.includes("dinner") || promptLower.includes("salmon") || promptLower.includes("tofu")) {
        fallbackUrl = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
      } else if (promptLower.includes("snack") || promptLower.includes("nuts")) {
        fallbackUrl = "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop";
      }
      
      return NextResponse.json({
        imageUrl: fallbackUrl,
        error: errorMessage,
        message: "Using placeholder image due to API error.",
      });
    }

    let data;
    try {
      data = JSON.parse(responseText);
    } catch (e) {
      console.error("Failed to parse OpenAI response:", e);
      return NextResponse.json({
        imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        error: "Invalid response from API",
      });
    }
    
    if (!data.data || !data.data[0] || !data.data[0].url) {
      console.error("Invalid response structure:", data);
      // Return a relevant placeholder based on prompt content
      const promptLower = prompt.toLowerCase();
      let fallbackUrl = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop";
      
      // Match specific food items
      if (promptLower.includes("oatmeal") || promptLower.includes("porridge")) {
        fallbackUrl = "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=300&fit=crop";
      } else if (promptLower.includes("egg") && !promptLower.includes("vegetable")) {
        fallbackUrl = "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop";
      } else if (promptLower.includes("yogurt")) {
        fallbackUrl = "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop";
      } else if (promptLower.includes("smoothie")) {
        fallbackUrl = "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop";
      } else if (promptLower.includes("salad")) {
        fallbackUrl = promptLower.includes("chicken") 
          ? "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop"
          : "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
      } else if (promptLower.includes("quinoa")) {
        fallbackUrl = "https://images.unsplash.com/photo-1512058564366-18510b2e7de6?w=400&h=300&fit=crop";
      } else if (promptLower.includes("chicken") && !promptLower.includes("salad")) {
        fallbackUrl = "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop";
      } else if (promptLower.includes("salmon") || promptLower.includes("fish")) {
        fallbackUrl = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
      } else if (promptLower.includes("tofu")) {
        fallbackUrl = "https://images.unsplash.com/photo-1611765083444-a3ce30f1c885?w=400&h=300&fit=crop";
      } else if (promptLower.includes("curry")) {
        fallbackUrl = "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop";
      } else if (promptLower.includes("rice") && !promptLower.includes("quinoa")) {
        fallbackUrl = "https://images.unsplash.com/photo-1516684669130-de6e7ce14b26?w=400&h=300&fit=crop";
      } else if (promptLower.includes("nuts") || promptLower.includes("almond")) {
        fallbackUrl = "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop";
      } else if (promptLower.includes("apple") || (promptLower.includes("fruit") && !promptLower.includes("smoothie"))) {
        fallbackUrl = "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=400&h=300&fit=crop";
      } else if (promptLower.includes("roasted") && promptLower.includes("vegetable")) {
        fallbackUrl = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
      } else if (promptLower.includes("stir-fried") || promptLower.includes("stir fried")) {
        fallbackUrl = "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop";
      } else if (promptLower.includes("hummus")) {
        fallbackUrl = "https://images.unsplash.com/photo-1571155329549-32b8198be827?w=400&h=300&fit=crop";
      } else if (promptLower.includes("pita") || promptLower.includes("bread")) {
        fallbackUrl = "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop";
      }
      
      return NextResponse.json({
        imageUrl: fallbackUrl,
        error: "Invalid response structure",
      });
    }

    console.log("Image generated successfully:", data.data[0].url.substring(0, 50));
    return NextResponse.json({
      imageUrl: data.data[0].url,
    });
  } catch (error: any) {
    console.error("Error generating image:", error);
    // Return a relevant placeholder based on prompt
    let fallbackUrl = "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop";
    try {
      const { prompt } = await request.json().catch(() => ({}));
      if (prompt) {
        const promptLower = prompt.toLowerCase();
        if (promptLower.includes("breakfast") || promptLower.includes("oatmeal")) {
          fallbackUrl = "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop";
        } else if (promptLower.includes("lunch") || promptLower.includes("salad")) {
          fallbackUrl = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop";
        } else if (promptLower.includes("dinner") || promptLower.includes("salmon")) {
          fallbackUrl = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
        } else if (promptLower.includes("snack")) {
          fallbackUrl = "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop";
        }
      }
    } catch (e) {
      // Use default fallback
    }
    
    return NextResponse.json({
      imageUrl: fallbackUrl,
      error: error.message || "Unknown error occurred",
      message: "Using placeholder image due to error.",
    });
  }
}

