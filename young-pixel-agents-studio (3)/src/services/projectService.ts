import { GoogleGenAI, Type } from "@google/genai";
import { FileNode } from "../types";

const PROJECT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "The name of the project" },
    description: { type: Type.STRING, description: "A brief description of the project" },
    files: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          path: { type: Type.STRING, description: "The full path of the file, e.g., 'src/components/Button.tsx'" },
          content: { type: Type.STRING, description: "The full source code of the file" },
          language: { type: Type.STRING, description: "The programming language of the file" }
        },
        required: ["path", "content", "language"]
      }
    }
  },
  required: ["name", "description", "files"]
};

export async function generateProject(prompt: string, techStack: string[], options?: Record<string, boolean>): Promise<{ name: string; description: string; files: FileNode[] }> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  
  const enabledOptions = Object.entries(options || {})
    .filter(([_, enabled]) => enabled)
    .map(([name]) => name)
    .join(", ");

  const systemInstruction = `
    You are an expert software architect and full-stack developer.
    Your task is to generate a COMPLETE, PRODUCTION-READY project structure based on a user's prompt.
    The project MUST be comprehensive and include:
    - All necessary boilerplate (package.json, tsconfig.json, .gitignore, etc.)
    - A clear directory structure (src/components, src/services, src/hooks, etc.)
    - Functional code for all requested features.
    - Specific modules requested: ${enabledOptions}.
    
    The tech stack requested is: ${techStack.join(", ")}.
    
    IMPORTANT: Do not just provide a few files. Provide a FULL directory structure with at least 10-15 files if the project is complex.
    Return the project structure in a JSON format that matches the provided schema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `User Prompt: ${prompt}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: PROJECT_SCHEMA
    }
  });

  const data = JSON.parse(response.text || "{}");
  
  // Convert flat file list to hierarchical tree
  const root: FileNode = {
    id: 'root',
    name: data.name || 'new-project',
    type: 'directory',
    children: []
  };

  const buildTree = (files: any[]) => {
    files.forEach(file => {
      const parts = file.path.split('/');
      let current = root;
      
      parts.forEach((part: string, index: number) => {
        const isLast = index === parts.length - 1;
        const existing = current.children?.find(c => c.name === part);
        
        if (existing) {
          current = existing;
        } else {
          const newNode: FileNode = {
            id: Math.random().toString(36).substr(2, 9),
            name: part,
            type: isLast ? 'file' : 'directory',
            children: isLast ? undefined : [],
            content: isLast ? file.content : undefined,
            language: isLast ? file.language : undefined
          };
          current.children?.push(newNode);
          current = newNode;
        }
      });
    });
  };

  buildTree(data.files || []);
  return { name: data.name, description: data.description, files: [root] };
}
