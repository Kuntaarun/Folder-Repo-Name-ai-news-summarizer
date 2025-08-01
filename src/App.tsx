import React, { useState } from 'react';
import { Header } from './components/Header';
import { ArticleInput } from './components/ArticleInput';
import { SummaryDisplay } from './components/SummaryDisplay';
import { SummaryHistory } from './components/SummaryHistory';
import { ThemeProvider } from './contexts/ThemeContext';
import { Summary } from './types';

function App() {
  const [currentSummary, setCurrentSummary] = useState<Summary | null>(null);
  const [summaryHistory, setSummaryHistory] = useState<Summary[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSummaryGenerated = (summary: Summary) => {
    setCurrentSummary(summary);
    setSummaryHistory(prev => [summary, ...prev]);
  };

  const handleLoadingSummary = (loading: boolean) => {
    setIsLoading(loading);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 transition-colors duration-300">
        <Header />
        
        <main className="container mx-auto px-4 py-8 space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              AI News Summarizer
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Transform lengthy articles into concise, intelligent summaries using advanced NLP technology
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <ArticleInput 
                onSummaryGenerated={handleSummaryGenerated}
                onLoadingChange={handleLoadingSummary}
              />
              <SummaryDisplay 
                summary={currentSummary} 
                isLoading={isLoading}
              />
            </div>
            
            <div>
              <SummaryHistory 
                summaries={summaryHistory}
                onSelectSummary={setCurrentSummary}
              />
            </div>
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;