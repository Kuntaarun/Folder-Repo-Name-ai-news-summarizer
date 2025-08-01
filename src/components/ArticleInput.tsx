import React, { useState } from 'react';
import { FileText, Link, Sparkles, Type } from 'lucide-react';
import { Summary, SummaryRequest } from '../types';
import { generateSummary } from '../utils/summaryService';

interface ArticleInputProps {
  onSummaryGenerated: (summary: Summary) => void;
  onLoadingChange: (loading: boolean) => void;
}

export const ArticleInput: React.FC<ArticleInputProps> = ({ 
  onSummaryGenerated, 
  onLoadingChange 
}) => {
  const [inputType, setInputType] = useState<'text' | 'url'>('text');
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [summaryType, setSummaryType] = useState<'brief' | 'standard' | 'detailed'>('standard');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const inputText = inputType === 'text' ? text : url;
    
    if (!inputText.trim()) return;

    onLoadingChange(true);
    
    try {
      const request: SummaryRequest = {
        text: inputText,
        type: summaryType,
        ...(inputType === 'url' && { url: inputText })
      };
      
      const summary = await generateSummary(request);
      onSummaryGenerated(summary);
      
      // Clear input after successful generation
      if (inputType === 'text') {
        setText('');
      } else {
        setUrl('');
      }
    } catch (error) {
      console.error('Error generating summary:', error);
    } finally {
      onLoadingChange(false);
    }
  };

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 dark:border-slate-700/50">
      <div className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
            Article Input
          </h3>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-700 rounded-xl p-1">
          <button
            type="button"
            onClick={() => setInputType('text')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-all ${
              inputType === 'text'
                ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Type className="w-4 h-4" />
            <span>Text</span>
          </button>
          <button
            type="button"
            onClick={() => setInputType('url')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-all ${
              inputType === 'url'
                ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Link className="w-4 h-4" />
            <span>URL</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {inputType === 'text' ? (
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Article Text
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your article text here..."
                className="w-full h-32 px-4 py-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                required
              />
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Article URL
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/article"
                className="w-full px-4 py-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Summary Type
            </label>
            <select
              value={summaryType}
              onChange={(e) => setSummaryType(e.target.value as 'brief' | 'standard' | 'detailed')}
              className="w-full px-4 py-3 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 dark:text-white"
            >
              <option value="brief">Brief (1-2 sentences)</option>
              <option value="standard">Standard (3-4 sentences)</option>
              <option value="detailed">Detailed (5-6 sentences)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={!(inputType === 'text' ? text.trim() : url.trim())}
            className="w-full flex items-center justify-center space-x-2 py-3 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generate Summary</span>
          </button>
        </form>
      </div>
    </div>
  );
};