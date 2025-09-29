// const apiKey=import.meta.env.GEMINI_KEY;



// To run this code you need to install the following dependencies:
// npm install @google/genai mime
// npm install -D @types/node

// import { GoogleGenerativeAI } from "@google/generative-ai";

// async function main(prompt) {
//     const ai = new GoogleGenAI({
//         apiKey: import.meta.env.GEMINI_KEY,
//     });
//     const config = {
//     };
//     const model = "gemini-1.5-flash";

//     const contents = [
//         {
//             role: 'user',
//             parts: [
//                 {
//                     text: prompt,
//                 },
//             ],
//         },
//     ];

//     const models = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
//     const result = await models.generateContent(prompt);

//     let fileIndex = 0;
//     for await (const chunk of response) {
//         console.log(chunk.text);
//     }
// }

// export default main;

// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({ apiKey: "AIzaSyDYIJcsfSw6TYGc_Ga_twV4gc-A9YaJG1s" });

// async function main(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: prompt,
//   });
//   console.log(response.text);
// }

// export default main;

// const {
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// } import"@google/generative-ai";

// const MODEL_NAME = "gemini-1.0-pro";
// const API_KEY = "AIzaSyDYIJcsfSw6TYGc_Ga_twV4gc-A9YaJG1s"; // Replace with your actual API key

// async function runChat(prompt) {
//   const genAI = new GoogleGenerativeAI(API_KEY);
//   const model = genAI.getGenerativeModel({ model: MODEL_NAME });

//   const generationConfig = {
//     temperature: 0.9,
//     topK: 1,
//     topP: 1,
//     maxOutputTokens: 2048,
//   };

//   const safetySettings = [
//     {
//       category: HarmCategory.HARM_CATEGORY_HARASSMENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//     {
//       category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
//       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//   ];

//   const chat = model.startChat({
//     generationConfig,
//     safetySettings,
//     history: [],
//   });

//   const result = await chat.sendMessage(prompt);
//   const response = result.response;

//   console.log(response.text());
// }

// export default runChat;


import { GoogleGenerativeAI } from "@google/generative-ai";

async function main(prompt) {
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY);

  // Choose a valid Gemini model
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  // Generate content
  const result = await model.generateContent(prompt);

  // Print output
  console.log(result.response.text());
}

export default main;
