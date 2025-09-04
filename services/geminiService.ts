
import { GoogleGenAI } from "@google/genai";

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = error => reject(error);
    });
};

export const generateMovie = async (prompt: string, image: File | null): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set. Please ensure it is configured.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    let imagePart;
    if (image) {
        const base64Image = await fileToBase64(image);
        imagePart = {
            imageBytes: base64Image,
            mimeType: image.type,
        };
    }
    
    // The prompt is enhanced to guide the model towards the desired output length and quality.
    const enhancedPrompt = `Create a highly detailed, realistic, and interesting movie that is between 3 to 5 minutes long based on the following idea: ${prompt}`;

    let operation = await ai.models.generateVideos({
        model: 'veo-2.0-generate-001',
        prompt: enhancedPrompt,
        image: imagePart,
        config: {
            numberOfVideos: 1
        }
    });

    // Poll for the result, as video generation is a long-running operation.
    while (!operation.done) {
        // Wait for 10 seconds before checking the status again.
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
        throw new Error("Video generation failed: No download link was returned from the API.");
    }

    // The API key must be appended to the download link to authenticate the request.
    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    if (!videoResponse.ok) {
        throw new Error(`Failed to download the generated video: ${videoResponse.statusText}`);
    }

    const videoBlob = await videoResponse.blob();
    const videoUrl = URL.createObjectURL(videoBlob);
    
    return videoUrl;
};
