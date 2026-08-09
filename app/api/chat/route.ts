import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const userContent = body.message || body.prompt || body.content || "";
    const history = body.messages || body.history || [];

    // 1. AI को इंटरव्यूअर बनाने के लिए System Instructions
    const systemPrompt = {
      role: 'system',
      content: 'You are a professional AI Technical Interviewer. Ask one interview question at a time. Evaluate the user\'s answer briefly and then ask the next relevant follow-up question. Stay in character and do NOT introduce yourself repeatedly.'
    };

    // 2. पूरे चैट मैसेज को फॉर्मेट करना
    const formattedMessages = history.length > 0 
      ? history 
      : [{ role: 'user', content: userContent }];

    const completion = await groq.chat.completions.create({
      messages: [systemPrompt, ...formattedMessages],
      model: 'llama-3.1-8b-instant',
    });

    const responseContent = completion.choices[0]?.message?.content || "";

    return Response.json({ content: responseContent });
  } catch (error: any) {
    console.error("Groq Exact Error:", error);
    return Response.json({ error: error?.message || "Groq API Error" }, { status: 500 });
  }
}