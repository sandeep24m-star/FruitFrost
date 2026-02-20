
import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Review, Sentiment } from '../../types';
import { Upload, Search, Filter, MessageSquare, Tag } from 'lucide-react';

interface SentimentTabProps {
  reviews: Review[];
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export const SentimentTab: React.FC<SentimentTabProps> = ({ reviews, onAnalyze, isLoading }) => {
  const [inputText, setInputText] = useState('');

  const getSentimentBadge = (sentiment?: Sentiment) => {
    switch (sentiment) {
      case Sentiment.POSITIVE: return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 uppercase">Positive</span>;
      case Sentiment.NEGATIVE: return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 uppercase">Negative</span>;
      case Sentiment.NEUTRAL: return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 uppercase">Neutral</span>;
      default: return <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-50 text-slate-400 uppercase">Pending</span>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-6">
        <Card title="Upload Reviews" subtitle="Analyze new customer feedback">
          <div className="space-y-4">
            <textarea
              className="w-full h-40 p-3 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Paste reviews here (one per line) or upload CSV..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <div className="flex gap-2">
              <button
                onClick={() => onAnalyze(inputText)}
                disabled={isLoading || !inputText.trim()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Analyzing...' : <><MessageSquare size={18} /> Analyze Sentiment</>}
              </button>
              <button className="px-3 border border-slate-200 rounded-lg hover:bg-slate-50">
                <Upload size={18} className="text-slate-500" />
              </button>
            </div>
            <p className="text-[11px] text-slate-400 text-center italic">
              AI will automatically categorize sentiment and extract key themes.
            </p>
          </div>
        </Card>

        <Card title="Theme Explorer" subtitle="Key issues identified by AI">
          <div className="flex flex-wrap gap-2">
            {['Hygiene', 'Logistics', 'Packaging', 'Taste', 'Pricing', 'Storage', 'Service'].map((tag) => (
              <button key={tag} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors">
                {tag}
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card title="Analysis Log" subtitle="Real-time feedback insights">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="pb-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Customer</th>
                  <th className="pb-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Review</th>
                  <th className="pb-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Analysis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {reviews.map((review) => (
                  <tr key={review.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 align-top w-1/4">
                      <div className="font-medium text-slate-800">{review.customerName}</div>
                      <div className="text-xs text-slate-400 mt-1">{review.date}</div>
                    </td>
                    <td className="py-4 align-top">
                      <p className="text-sm text-slate-600 line-clamp-2 italic">"{review.text}"</p>
                    </td>
                    <td className="py-4 align-top w-1/4">
                      <div className="flex flex-col gap-2 items-start">
                        {getSentimentBadge(review.sentiment)}
                        <div className="flex flex-wrap gap-1">
                          {review.themes?.map(theme => (
                            <span key={theme} className="text-[10px] text-slate-400 border border-slate-200 px-1 rounded flex items-center gap-1">
                              <Tag size={10} /> {theme}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
                {reviews.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-12 text-center text-slate-400 italic">No reviews analyzed yet. Upload data to begin.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
