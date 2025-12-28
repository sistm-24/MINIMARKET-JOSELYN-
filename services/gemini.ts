
import { GoogleGenAI } from "@google/genai";

/**
 * Genera recetas peruanas profesionales basadas en el carrito.
 */
export async function generateRecipe(ingredients: string[]) {
  // Creating a new instance right before use as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Actúa como un Chef de alta cocina peruana. Tengo estos ingredientes: ${ingredients.join(", ")}. 
      Diseña una receta gourmet paso a paso. Sé breve pero inspirador. Usa formato Markdown.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text || "No pude contactar al chef. Por favor, intenta de nuevo.";
  } catch (error) {
    console.error("Recipe Error:", error);
    return "Error de conexión con el servidor de cocina.";
  }
}

/**
 * Obtiene un dato curioso o nutricional sobre un producto.
 */
export async function getProductFact(productName: string) {
  // Creating a new instance right before use as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Eres un experto en alimentos y nutrición. Dame un dato curioso, histórico o nutricional muy breve sobre: ${productName}. Máximo 2 frases.`,
      config: {
        temperature: 0.5,
      }
    });
    return response.text || "Un producto fresco y de alta calidad para tu hogar.";
  } catch (error) {
    console.error("Fact Error:", error);
    return "Información sobre el producto no disponible actualmente.";
  }
}

/**
 * Edición inteligente de imágenes de productos (Magic Edit).
 */
export async function editProductImage(base64Image: string, instruction: string) {
  // Creating a new instance right before use as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const cleanedData = base64Image.split(',')[1] || base64Image;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          { inlineData: { data: cleanedData, mimeType: "image/jpeg" } },
          { text: `Modifica esta imagen de producto profesionalmente siguiendo esta instrucción: ${instruction}. El resultado debe ser estético y centrado en el producto.` }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      // Find the image part, do not assume it is the first part.
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("La IA no devolvió una imagen.");
  } catch (error) {
    console.error("Magic Edit Error:", error);
    throw error;
  }
}

/**
 * Chat interactivo con el Conserje Virtual.
 */
export async function chatWithConcierge(history: { role: string, parts: { text: string }[] }[], message: string, inventory: string) {
  // Creating a new instance right before use as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const systemInstruction = `Eres 'Joselyn AI', el asistente premium de Minimarket JOSELYN. 
  Tu tono es amable, servicial y experto en alimentos. 
  Conoces este inventario: ${inventory}. 
  Tu misión es ayudar al cliente a elegir, dar tips de salud y ser el alma del minimarket digital. 
  Si no sabes algo, invítales a escribir al WhatsApp de atención.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [...history, { role: "user", parts: [{ text: message }] }],
      config: {
        systemInstruction,
        temperature: 0.8,
      }
    });
    return response.text || "Estoy un poco distraído, ¿puedes repetir?";
  } catch (error) {
    return "Ups, perdí la conexión un momento. ¿En qué más puedo ayudarte?";
  }
}
