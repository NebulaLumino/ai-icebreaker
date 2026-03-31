import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert in group facilitation, social psychology, and interactive activity design. You specialize in creating icebreaker activities and games that rapidly build trust, reduce social anxiety, and create genuine connection in group settings. Draw from research on contact hypothesis, group formation theory (Tuckman), and experiential learning design. Be creative, inclusive, and practical. Format output with clear markdown headers, numbered steps, and clear facilitation instructions.`,
      },
      {
        role: "user",
        content: `Generate icebreaker activities for the following group situation:

${input}

Please generate a complete icebreaker package including:

# Icebreaker Generator

## 1. Quick-fire Icebreakers (5 minutes or less)
3-4 fast activities for when you have minimal time.

## 2. Medium Icebreakers (10-20 minutes)
2-3 more involved activities for deeper connection.

## 3. Activity Instructions
Step-by-step facilitation instructions for each recommended activity.

## 4. Variations for Different Group Types
How to adapt each activity for virtual groups, shy participants, or large groups.

## 5. Topics & Questions to Use
Suggested discussion questions or prompts for each activity.

## 6. What to Avoid
Common icebreaker mistakes that create discomfort rather than connection.

## 7. Supplies Needed
Any materials required (minimal supplies preferred).`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
