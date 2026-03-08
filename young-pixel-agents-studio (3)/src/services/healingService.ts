import { GoogleGenAI, Type } from "@google/genai";
import { FileNode } from "../types";

const HEALING_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    fixes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          path: { type: Type.STRING, description: "The full path of the file to fix or create" },
          content: { type: Type.STRING, description: "The corrected or new source code" },
          reason: { type: Type.STRING, description: "Why this fix was applied" }
        },
        required: ["path", "content", "reason"]
      }
    }
  },
  required: ["fixes"]
};

export async function healProject(files: FileNode[]): Promise<{ path: string; content: string; reason: string }[]> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  
  // Flatten files for the prompt
  const flattenFiles = (nodes: FileNode[], path = ""): any[] => {
    let result: any[] = [];
    nodes.forEach(node => {
      const currentPath = path ? `${path}/${node.name}` : node.name;
      if (node.type === 'file') {
        result.push({ path: currentPath, content: node.content });
      } else if (node.children) {
        result = [...result, ...flattenFiles(node.children, currentPath)];
      }
    });
    return result;
  };

  const projectContext = JSON.stringify(flattenFiles(files));

  const systemInstruction = `
    You are a "Self-Healing" AI Agent. 
    Your task is to scan the provided project files, identify errors (syntax, logic, missing imports), and suggest fixes.
    You can also suggest new files if they are missing (e.g., a missing component or utility).
    Provide the fixes in a JSON format matching the schema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Project Context: ${projectContext}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: HEALING_SCHEMA
    }
  });

  const data = JSON.parse(response.text || "{}");
  return data.fixes || [];
}
