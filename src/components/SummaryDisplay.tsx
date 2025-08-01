import React from 'react';
import { Copy, Download, Share2, BarChart3, Clock } from 'lucide-react';
import { Summary } from '../types';

interface SummaryDisplayProps {
  summary: Summary | null;
  isLoading: boolean;
}

export const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ summary, isLoading }) => {
  const handleCopy = async () => {
    if (summary) {
      await navigator.clipboard.writeText(summary.summary);
    }
  };

  const handleDownload = () => {
    if (summary) {
      const content = `Title: ${summary.title}\n\nOriginal Text:\n${summary.originalText}\n\nSummary:\n${summary.summary}\n\nGenerated: ${summary.timestamp.toLocaleString()}`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `summary-${summary.id}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const handleShare = async () => {
    if (summary && navigator.share) {
      await navigator.share({
        title: summary.title,
        text: summary.summary,
        url: summary.url
      });
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 dark:border-slate-700/50">
        <div className="animate-pulse space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
            <div className="flex-1">
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
              <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2 mt-1"></div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 dark:border-slate-700/50">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
            No Summary Yet
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Enter an article above to generate your first AI-powered summary
          </p>
        </div>
      </div>
    );
  }

  const compressionRatio = Math.round(((summary.wordCount.original - summary.wordCount.summary) / summary.wordCount.original) * 100);

  return (
    <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 dark:border-slate-700/50">
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                Summary
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 capitalize">
                {summary.summaryType} • {compressionRatio}% compression
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Copy summary"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title="Download summary"
            >
              <Download className="w-4 h-4" />
            </button>
            {typeof navigator.share === "function" && (
              <button
                onClick={handleShare}
                className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                title="Share summary"
              >
                <Share2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
          <p className="text-slate-900 dark:text-white leading-relaxed text-lg">
            {summary.summary}
          </p>
        </div>

        <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-4">
            <span>{summary.wordCount.original} → {summary.wordCount.summary} words</span>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{summary.timestamp.toLocaleString()}</span>
            </div>
          </div>
          {summary.url && (
            <a
              href={summary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              View Original
            </a>
          )}
        </div>
      </div>
    </div>
  );
};