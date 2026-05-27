import { serve } from "https://deno.land/std/http/server.ts";

// Moderation rules - expand as needed
const bannedPatterns = [
  /\bslur1\b/i,
  /\bslur2\b/i,
  /\bhate\b/i,
  /\bharass\b/i,
  /\bthreaten\b/i,
  /\bkill\s+myself\b/i,
  /\bsuicide\b/i,
  /\bself\s*harm\b/i,
  /\bemail\b/i,
  /\bphone\b/i,
  /\baddress\b/i,
  /\bssn\b/i,
  /\bcredit\s*card\b/i,
  /\bpassword\b/i,
  /@gmail/i,
  /@yahoo/i,
  /@hotmail/i,
  /https?:\/\//i, // URLs
  /spam/i,
  /scam/i,
  /fake/i,
  /click\s+here/i,
  /buy\s+now/i,
  /free\s+money/i,
  /follow\s+me/i,
  /subscribe/i
];

function violates(text: string): boolean {
  return bannedPatterns.some(pattern => pattern.test(text));
}

serve(async (req) => {
  try {
    const { text, mode, user_id } = await req.json();
    
    if (!text || typeof text !== 'string') {
      return new Response(
        JSON.stringify({ error: "Text is required" }), 
        { 
          status: 400, 
          headers: { "Content-Type": "application/json" } 
        }
      );
    }

    // Check for violations
    if (violates(text)) {
      // During Demon Hours, replace with auto-confession instead of blocking
      if (mode === 'demon') {
        return new Response(
          JSON.stringify({ 
            text: "I confess… I pooped my pants.", 
            auto_confession: true 
          }), 
          { 
            headers: { "Content-Type": "application/json" } 
          }
        );
      }
      
      // Outside Demon Hours, block the content
      return new Response(
        JSON.stringify({ error: "Content blocked" }), 
        { 
          status: 400, 
          headers: { "Content-Type": "application/json" } 
        }
      );
    }

    // Content is clean
    return new Response(
      JSON.stringify({ 
        text, 
        auto_confession: false 
      }), 
      { 
        headers: { "Content-Type": "application/json" } 
      }
    );

  } catch (error) {
    console.error('Moderation error:', error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }), 
      { 
        status: 500, 
        headers: { "Content-Type": "application/json" } 
      }
    );
  }
});
