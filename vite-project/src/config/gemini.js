
// To run this code you need to install the following dependencies:
// npm install @google/genai mime
// npm install -D @types/node

import {
  GoogleGenAI,
} from '@google/genai';

async function main(prompt) {
  const ai = new GoogleGenAI({
    apiKey: "AIzaSyA1qiq4bCtzNbyW8f_1kR6OB8efmzKbN88",
  });
  const tools = [
    {
      googleSearch: {
      }
    },
  ];
  const config = {
    tools,
  };
  const model = 'gemini-2.0-flash';
  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: prompt,
        },
      ],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });
  let fullText = '';
  for await (const chunk of response) {
    if (chunk.text) {
      fullText += chunk.text;
      console.log(chunk.text); // Optional: log each chunk
    }
  }
  return fullText;
}

export default main;
