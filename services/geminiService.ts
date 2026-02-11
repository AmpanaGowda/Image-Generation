
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export class GeminiService {
  private static getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  static async generateImage(prompt: string): Promise<string> {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in response");
  }

  static async generateVideo(
    prompt: string, 
    imageBytes?: string, 
    aspectRatio: '16:9' | '9:16' = '16:9',
    onStatusUpdate?: (msg: string) => void
  ): Promise<string> {
    const ai = this.getClient();
    
    onStatusUpdate?.("Initializing Veo engine...");
    
    const videoConfig: any = {
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: aspectRatio
      }
    };

    if (imageBytes) {
      videoConfig.image = {
        imageBytes: imageBytes,
        mimeType: 'image/png'
      };
    }

    let operation = await ai.models.generateVideos(videoConfig);

    const messages = [
      "Analyzing visual composition...",
      "Synthesizing motion vectors...",
      "Rendering cinematic details...",
      "Polishing frame transitions...",
      "Finalizing cosmic elements...",
      "Brewing cosmic dust..."
    ];
    let msgIdx = 0;

    while (!operation.done) {
      onStatusUpdate?.(messages[msgIdx % messages.length]);
      msgIdx++;
      await new Promise(resolve => setTimeout(resolve, 8000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Video generation failed - no URI returned.");

    onStatusUpdate?.("Downloading high-quality render...");
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }
}
