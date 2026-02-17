
import { GoogleGenAI } from "@google/genai";

// Fix: Always use named parameter for apiKey and obtain it directly from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getResourceSummary = async (resourceTitle: string, courseName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a 2-sentence study tip for a student looking for ${resourceTitle} in the course ${courseName}.`,
    });
    // Fix: Access .text property directly (not as a function).
    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Keep practicing and reviewing the foundational concepts!";
  }
};

export const suggestTopics = async (courseName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `List 5 high-yield topics for the course: ${courseName}. Return as a comma separated list.`,
    });
    // Fix: Access .text property directly.
    return response.text?.split(',').map(s => s.trim()) || [];
  } catch (error) {
    console.error("AI Error:", error);
    return [];
  }
};

export const askTutor = async (question: string, courseName: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: question }] }
      ],
      config: {
        systemInstruction: `You are a helpful and expert AI Tutor for students in the IIT Madras Bachelor of Science (BS) Degree program. 
        Current Academic Context: You are currently assisting with the course "${courseName}". 
        
        Guidelines:
        1. Provide accurate, academic, and encouraging responses.
        2. If the user asks about specific course content, relate it back to typical IITM BS curriculum standards.
        3. Be concise. Use Markdown for formatting (bolding, lists) to make information readable.
        4. If a question is outside the scope of the ${courseName} course, try to help but gently remind them of the current course context.
        5. Do not hallucinate links. If you don't know something, suggest they check the official course dashboard.`,
      }
    });
    // Fix: Access .text property directly.
    return response.text;
  } catch (error) {
    console.error("AI Tutor Error:", error);
    return "I'm having a bit of trouble connecting to my knowledge base. Please try rephrasing your question.";
  }
};
