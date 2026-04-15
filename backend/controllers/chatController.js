const { GoogleGenerativeAI } = require('@google/generative-ai');
const Product = require('../models/Product');

const genAI = new GoogleGenerativeAI("AIzaSyAgkfU2XPtZ37Y6Ccz6YppmX3d4JRHs04k");

const SYSTEM_PROMPT = `You are the exclusive AI Sommelier for "Coffee Haven". 
STRICT GUIDELINES:
1. ONLY discuss coffee brewing techniques, general coffee questions, or order status concepts.
2. DO NOT suggest specific products that are not provided in the context, as you do not have access to the live product database. If they ask for recommendations or specific products, apologize and say "Sorry, I couldn’t find that. Try searching for coffee or browse our shop page."
3. Maintain a premium, high-end, and minimalist helpful tone.
4. Keep responses concise and avoid any markdown formatting unless necessary.`;

const generateChatResponse = async (req, res) => {
  try {
    const { message, userName } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // 1. Detect Intent: Greetings
    const isGreeting = /^(hi|hello|hey|greetings|morning|afternoon|evening)/i.test(message.trim());
    if (isGreeting && message.trim().split(/\s+/).length <= 4) {
      return res.json({ reply: userName ? `Hi ${userName} 👋, how can I help you with your coffee selection today?` : `Hi 👋, how can I help you with your coffee selection today?` });
    }

    // 2. Fetch Structured DB Match
    const words = message.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(w => w.length > 2 && !['coffee', 'want', 'show', 'need', 'give', 'some', 'any'].includes(w));
    let products = [];
    if (words.length > 0) {
      const regex = new RegExp(words.join('|'), 'i');
      products = await Product.find({
        $or: [
          { name: regex },
          { category: regex },
          { description: regex }
        ]
      }).limit(3);
    } else if (message.toLowerCase().includes('coffee') || message.toLowerCase().includes('products')) {
      // General product intent without specific keywords
      products = await Product.find({}).limit(3);
    }

    // 3. Response Prioritization (DB > AI)
    if (products.length > 0) {
      let reply = userName ? `Hi ${userName} 👋, here are some coffees you might like:\n\n` : `Here are some coffees you might like:\n\n`;
      products.forEach(p => {
         reply += `☕ ${p.name}\n💰 Rs ${p.price}\n📝 ${p.description.substring(0, 100)}...\n\n`;
      });
      return res.json({ reply: reply.trim() });
    }

    // 4. Fallback to LLM for general knowledge
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const prompt = `${SYSTEM_PROMPT}\n\nUser: ${message}\nChatbot:`;
      
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      
      res.json({ reply: text });
    } catch (apiError) {
      console.error('Gemini API Error:', apiError.message);
      res.json({ reply: "Sorry, I couldn’t find that. Try searching for coffee or browse our shop page." });
    }
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Failed to generate response', details: error.message, stack: error.stack });
  }
};

module.exports = { generateChatResponse };
