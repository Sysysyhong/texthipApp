
import { GoogleGenAI, Type } from "@google/genai";
import { Book, Quiz } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY not found in environment variables. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateQuizFromContent = async (bookTitle: string, contentSummary: string): Promise<Quiz[] | null> => {
    const prompt = `Based on the following content from the book "${bookTitle}", create a series of 3 simple multiple-choice quiz questions to check for comprehension. Each question should be straightforward. The content is: "${contentSummary}". For each question, provide four options and specify the correct answer. Format the output as a JSON array of objects.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            question: { type: Type.STRING },
                            options: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING }
                            },
                            correctAnswer: { type: Type.STRING }
                        },
                        required: ["question", "options", "correctAnswer"]
                    }
                }
            }
        });
        
        const jsonText = response.text.trim();
        const quizData = JSON.parse(jsonText);
        
        if (Array.isArray(quizData) && quizData.length > 0 && quizData.every(q => q.question && Array.isArray(q.options) && q.options.length >= 2 && q.correctAnswer)) {
            return quizData as Quiz[];
        }
        return null;
    } catch (error) {
        console.error("Error generating quiz:", error);
        return null;
    }
};

export const getBookRecommendations = async (readingHistoryTitles: string[]): Promise<Book[]> => {
    const prompt = `Based on this reading history: [${readingHistoryTitles.join(', ')}], recommend 3 new books. For each book, provide the title, author, a one-sentence description, and a difficulty rating from 1 (easy) to 5 (expert).`;
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            author: { type: Type.STRING },
                            description: { type: Type.STRING },
                            difficulty: { type: Type.INTEGER }
                        },
                        required: ["title", "author", "description", "difficulty"]
                    }
                }
            }
        });

        const jsonText = response.text.trim();
        const recommendedBooks = JSON.parse(jsonText);

        return recommendedBooks.map((book: any, index: number) => ({
            id: `rec_${Date.now()}_${index}`,
            title: book.title,
            author: book.author,
            difficulty: book.difficulty,
            coverImage: `https://picsum.photos/seed/${book.title.replace(/\s/g, '')}/200/300`
        }));
    } catch (error) {
        console.error("Error getting book recommendations:", error);
        return [];
    }
};

export const searchBooks = async (query: string): Promise<Book[]> => {
    const prompt = `Search for 5 books that match the query: "${query}". For each book, provide the title, author, a one-sentence description, and a difficulty rating from 1 (easy) to 5 (expert).`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            author: { type: Type.STRING },
                            description: { type: Type.STRING },
                            difficulty: { type: Type.INTEGER }
                        },
                        required: ["title", "author", "description", "difficulty"]
                    }
                }
            }
        });

        const jsonText = response.text.trim();
        const searchResults = JSON.parse(jsonText);

        return searchResults.map((book: any, index: number) => ({
            id: `search_${Date.now()}_${index}`,
            title: book.title,
            author: book.author,
            difficulty: book.difficulty,
            coverImage: `https://picsum.photos/seed/${book.title.replace(/\s/g, '')}/200/300`,
            content: book.description // Use description as placeholder content
        }));
    } catch (error) {
        console.error("Error searching for books:", error);
        return [];
    }
};
