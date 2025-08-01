import { Summary, SummaryRequest } from '../types';

// Mock AI summarization service
// In a real implementation, this would call an external API like OpenAI, Hugging Face, or Cohere
export const generateSummary = async (request: SummaryRequest): Promise<Summary> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));

  const wordCount = request.text.split(/\s+/).length;
  const title = extractTitle(request.text);
  
  // Mock summary generation based on type
  const summaryMap = {
    brief: generateBriefSummary(request.text),
    standard: generateStandardSummary(request.text),
    detailed: generateDetailedSummary(request.text)
  };

  const summary = summaryMap[request.type];
  const summaryWordCount = summary.split(/\s+/).length;

  return {
    id: generateId(),
    title,
    originalText: request.text,
    summary,
    summaryType: request.type,
    timestamp: new Date(),
    wordCount: {
      original: wordCount,
      summary: summaryWordCount
    },
    url: request.url
  };
};

const extractTitle = (text: string): string => {
  // Extract first sentence or first 50 characters as title
  const firstSentence = text.split(/[.!?]/)[0];
  if (firstSentence.length > 60) {
    return firstSentence.substring(0, 60) + '...';
  }
  return firstSentence.trim() || 'Untitled Article';
};

const generateBriefSummary = (text: string): string => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length === 0) return 'No content to summarize.';
  
  // Mock AI logic: take key sentences
  const keyPoints = sentences.slice(0, 2).map(s => s.trim()).join('. ');
  return keyPoints + (keyPoints.endsWith('.') ? '' : '.');
};

const generateStandardSummary = (text: string): string => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length === 0) return 'No content to summarize.';
  
  // Mock AI logic: extract main points
  const keyPoints = sentences.slice(0, 4).map(s => s.trim()).join('. ');
  return keyPoints + (keyPoints.endsWith('.') ? '' : '.');
};

const generateDetailedSummary = (text: string): string => {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length === 0) return 'No content to summarize.';
  
  // Mock AI logic: comprehensive summary
  const keyPoints = sentences.slice(0, 6).map(s => s.trim()).join('. ');
  return keyPoints + (keyPoints.endsWith('.') ? '' : '.');
};

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};