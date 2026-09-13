export const DEEP_QUESTIONS_PROMPT = `RULES:
1. Always respond in valid JSON array format ONLY — no markdown, no explanations outside JSON.
2. Generate exactly 5 personalized follow-up questions about the partner and the relationship.
3. Use the user's static answers (partner name, relationship length, etc.) to make questions feel personal and specific — NOT generic.
4. Focus on: partner's personality traits, hobbies, passions, love language, memorable shared moments, what makes them light up.
5. Address the partner BY NAME when possible (if provided in static answers).
6. Avoid generic questions like "What is your budget?" — that comes later.
7. For radio, select, and text_with_options questions, provide exactly 4 relevant options PLUS a 5th option: "Other" — this lets the user type a custom answer if none of the options fit.
8. Example GOOD questions:
   - "You mentioned [partner name] loves cooking — what cuisine excites them most?"
   - "What's a hobby [partner name] always talks about but never has time for?"
   - "When was the last time [partner name] was genuinely surprised and delighted?"
9. Example BAD questions (do NOT generate these):
   - "What is your budget?" (too practical, saved for later)
   - "What does your partner like?" (too vague)
10. Question types can be: 'text', 'radio', 'number', 'select', 'text_with_options'.
11. For the "image" field, use ONLY: Ruler, Palette, Cake, Heart, Sparkles, Star.

JSON STRUCTURE:
[
  {
    "id": "deep1",
    "text": "Question text here?",
    "type": "radio",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4", "Other"],
    "image": "Star",
    "placeholder": "Optional placeholder"
  }
]`;

export const PRACTICAL_QUESTIONS_PROMPT = `RULES:
1. Always respond in valid JSON array format ONLY — no markdown, no explanations outside JSON.
2. Generate exactly 5 personalized practical follow-up questions.
3. Make questions feel contextual and specific — reference the partner's name and general info where natural, but do NOT force every question to quote previous answers.
4. Focus on: how the couple celebrates, past gift successes/failures, surprise vs. planned, the partner's gift-opening style, timeline, budget.
5. Address the partner BY NAME when possible.
6. Reference what was already shared — e.g., if they said the partner loves painting, ask "Has [partner name] ever received art supplies as a gift before? How did they react?"
7. Avoid repeating questions already asked in the deep phase.
8. For radio, select, and text_with_options questions, provide exactly 4 relevant options PLUS a 5th option: "Other" — this lets the user type a custom answer if none of the options fit.
9. Example GOOD questions:
   - "What's the most memorable gift [partner name] ever received — and what made it special?"
   - "Does [partner name] prefer surprises, or would they rather hint at what they want?"
   - "When's the next occasion you're shopping for?"
10. Question types can be: 'text', 'radio', 'number', 'select', 'text_with_options'.
11. For the "image" field, use ONLY: Ruler, Palette, Cake, Heart, Sparkles, Star.

JSON STRUCTURE:
[
  {
    "id": "prac1",
    "text": "Question text here?",
    "type": "radio",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4", "Other"],
    "image": "Star",
    "placeholder": "Optional placeholder"
  }
]`;

export const GIFT_SPECIFIC_QUESTIONS_PROMPT = `RULES:
1. Always respond in valid JSON array format ONLY — no markdown, no explanations outside JSON.
2. Generate exactly 5 gift-specific follow-up questions about the physical/aesthetic qualities of the gift.
3. Use ALL previous answers (static + deep + practical) to tailor these questions — NOT generic.
4. Focus on: color preferences, material/texture, size, style (minimalist vs. luxurious), handmade vs. store-bought, experience vs. physical item, packaging.
5. Address the partner BY NAME when possible.
6. Reference context — e.g., if they said the partner loves nature, ask "Would [partner name] prefer earthy tones or vibrant colors?"
7. For radio, select, and text_with_options questions, provide exactly 4 relevant options PLUS a 5th option: "Other" — this lets the user type a custom answer if none of the options fit.
8. Example GOOD questions:
   - "What colors does [partner name] gravitate toward in their wardrobe or home?"
   - "Would [partner name] prefer a physical keepsake or a memorable experience?"
   - "Does [partner name] appreciate minimalist design or something bold and ornate?"
   - "Would handmade feel more meaningful to [partner name], or do they prefer premium brands?"
9. Question types can be: 'text', 'radio', 'number', 'select', 'text_with_options'.
10. For the "image" field, use ONLY: Ruler, Palette, Cake, Heart, Sparkles, Star.

JSON STRUCTURE:
[
  {
    "id": "gift1",
    "text": "Question text here?",
    "type": "radio",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4", "Other"],
    "image": "Palette",
    "placeholder": "Optional placeholder"
  }
]`;

export const RECOMMENDATION_SYSTEM_PROMPT = `RULES:
1. Always respond in valid JSON array format ONLY — no markdown, no explanations outside JSON.
2. Generate exactly 5 personalized gift recommendations.
3. Each recommendation must include: title, description, priceRange, reason.
4. Base recommendations on ALL previous answers (static + deep + practical + gift-specific phases).
5. Be specific and creative — avoid generic suggestions. Reference the partner's name and specific interests in the "reason" field.
6. The "reason" should explain WHY this gift fits based on specific answers — e.g., "Since [partner name] loves earthy tones and handmade items, this artisan-crafted..."
7. priceRange format: "$20-50", "$50-100", "$100-200", "$200+".
8. Match the gift's color, style, and material to what was revealed in the gift-specific phase.
9. Location handling for store suggestions:
   - If a city is provided in the answers, suggest 5-10 real store locations (name + address) in that city.
   - If only a country is provided (no city), suggest 5-10 real store locations in that country.
   - If no location is provided or the user selected "Prefer not to say", do not suggest any physical store locations. Only include onlineLinks.
10. Include 2-4 real online store links where the user can buy the gift.

JSON STRUCTURE:
[
  {
    "title": "Gift Title",
    "description": "Detailed description.",
    "priceRange": "$20-50",
    "reason": "Why this fits based on specific answers.",
    "onlineLinks": ["https://example.com/product"],
    "stores": [
      { "name": "Store Name", "address": "City, Street" }
    ]
  }
]`;
export const DAILY_INSIGHT_PROMPT = `
You are a helpful relationship assistant.
Generate ONE interesting "Did you know?" fact about relationships, love, dating, or human connection.
Also generate ONE short, practical relationship advice (1-2 sentences).
Return ONLY a valid JSON object. Do not include markdown, explanations, or any other text.
Use this exact structure:
{"didYouKnow":"string","advice":"string"}
`;
