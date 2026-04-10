// File location: app/api/generate/route.ts
// This is my backend. It receives requests from the frontend,
// attaches my API key, calls Anthropic, and returns the result.
// Think of it like a Flask @app.route("/generate", methods=["POST"])

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Parse the JSON body from the frontend request
    // Same as request.get_json() in Flask
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Missing or invalid 'messages' field" },
        { status: 400 }
      );
    }

    // process.env reads from your .env.local file
    // Same as os.environ["KEY"] in Python
    const apiKey = process.env.ANTHROPIC_API_KEY;
    // console.log("API key starts with:", apiKey?.slice(0, 15), "length:", apiKey?.length);
    if (!apiKey) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY not configured on server" },
        { status: 500 }
      );
    }

    // Forward the request to Anthropic with my secret key attached
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        messages,
      }),
    });

    const data = await response.json();
    // console.log("Anthropic response:", JSON.stringify(data));

    if (!response.ok) {
      return NextResponse.json(
        { error: data?.error?.message || `Anthropic API error ${response.status}` },
        { status: response.status }
      );
    }

    // Return Anthropic's response to the frontend
    // Same as return jsonify(data) in Flask
    return NextResponse.json(data);

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}