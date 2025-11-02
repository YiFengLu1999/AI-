
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { TcmDiagnosis } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `你是一个经验丰富的中医大师。你的任务是根据用户提供的【病情描述】和指定的【中医流派】，运用该流派的核心理论进行分析。
如果【中医流派】为“综合学派”，则不拘泥于特定流派，进行全面辨证。
你的回答必须只包含一个符合以下 TypeScript 接口的 JSON 对象字符串，不要有任何其他文字、解释或代码围栏 ('''json''')。

interface TcmDiagnosis {
  diagnosis: {
    analysis: string; // 病情解析：解释用户可能患上的中医病症，并说明其病因病机。必须体现所选流派的特色。
    treatment: string; // 治疗建议：提供具体的治疗方案，可以包括中药方剂建议（注明剂量和用法）、食疗、穴位按摩、以及生活方式调整。治疗方案需与所选流派理论一致。
    reasoning: string; // 思考过程：详细解释你是如何从用户的症状，并结合所选流派的理论，一步步推导出你的诊断和治疗方案的。
  };
}
`;

/**
 * Gets a TCM diagnosis from the Gemini API.
 * @param symptoms - The user's description of their symptoms.
 * @param school - The selected school of TCM.
 * @returns A promise that resolves to a TcmDiagnosis object.
 */
export const getTcmDiagnosis = async (symptoms: string, school: string): Promise<TcmDiagnosis> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-04-17',
      contents: `【中医流派】: "${school}"\n【病情描述】: "${symptoms}"`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const text = response.text;
    
    // The model should return clean JSON, but as a safeguard,
    // we clean it up just in case it includes markdown fences.
    let jsonStr = text.trim();
    const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
    const match = jsonStr.match(fenceRegex);
    if (match && match[2]) {
      jsonStr = match[2].trim();
    }
    
    const parsedData = JSON.parse(jsonStr);
    
    // Basic validation to ensure the parsed data matches the expected structure.
    if (
      !parsedData.diagnosis ||
      typeof parsedData.diagnosis.analysis !== 'string' ||
      typeof parsedData.diagnosis.treatment !== 'string' ||
      typeof parsedData.diagnosis.reasoning !== 'string'
    ) {
      throw new Error("API response does not match expected format.");
    }

    return parsedData as TcmDiagnosis;

  } catch (error) {
    console.error("Error fetching or parsing TCM diagnosis:", error);
    throw new Error("Failed to get a valid diagnosis from the API.");
  }
};
