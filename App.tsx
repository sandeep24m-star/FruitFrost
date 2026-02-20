
import React, { useState, useEffect, useCallback } from 'react';
import { Layout, BarChart3, PieChart as PieChartIcon, Search, ShieldAlert, Settings, Bell, User, LogOut, Sun, Moon } from 'lucide-react';
import { OverviewTab } from './components/dashboard/OverviewTab';
import { SentimentTab } from './components/dashboard/SentimentTab';
import { ChurnTab } from './components/dashboard/ChurnTab';
import { Review, CustomerData, ChurnPrediction, Sentiment, RiskLevel, SentimentSummary } from './types';
import * as gemini from './services/geminiService';

const MOCK_REVIEWS: Review[] = [
  { id: '1', customerName: 'The Sky Bar', date: '2024-03-01', text: 'Love the flavor, but the storage boxes arrived slightly damaged last time.', sentiment: Sentiment.NEUTRAL, themes: ['Storage', 'Packaging'] },
  { id: '2', customerName: 'Ocean View Hotel', date: '2024-03-02', text: 'Hygiene is top-notch. Our guests are raving about the infused aroma of the cubes.', sentiment: Sentiment.POSITIVE, themes: ['Hygiene', 'Taste'] },
  { id: '3', customerName: 'QuickSip Cafe', date: '2024-02-28', text: 'The price increase is hard to justify for a small shop like ours.', sentiment: Sentiment.NEGATIVE, themes: ['Pricing'] },
  { id: '4', customerName: 'Event Co.', date: '2024-03-05', text: 'Perfect for high-end weddings. Delivered on time and looked beautiful.', sentiment: Sentiment.POSITIVE, themes: ['Logistics', 'Visuals'] },
];

const MOCK_CUSTOMERS: CustomerData[] = [
  { id: 'CUST001', name: 'The Sky Bar', orderFrequency: 12, avgOrderSize: 50, lastPurchaseDate: '2024-03-01', complaintCount: 2, priceSensitivity: 'Medium', segment: 'Bar' },
  { id: 'CUST002', name: 'Ocean View Hotel', orderFrequency: 30, avgOrderSize: 200, lastPurchaseDate: '2024-03-02', complaintCount: 0, priceSensitivity: 'Low', segment: 'Hotel' },
  { id: 'CUST003', name: 'QuickSip Cafe', orderFrequency: 4, avgOrderSize: 10, lastPurchaseDate: '2024-02-15', complaintCount: 1, priceSensitivity: 'High', segment: 'Cafe' },
  { id: 'CUST004', name: 'Gourmet Caterers', orderFrequency: 2, avgOrderSize: 80, lastPurchaseDate: '2024-01-20', complaintCount: 3, priceSensitivity: 'Medium', segment: 'Event' },
];

function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'sentiment' | 'churn'>('overview');
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [customers, setCustomers] = useState<CustomerData[]>(MOCK_CUSTOMERS);
  const [predictions, setPredictions] = useState<ChurnPrediction[]>([]);
  const [executiveSummary, setExecutiveSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const sentimentSummary: SentimentSummary = {
    distribution: [
      { name: 'Positive', value: reviews.filter(r => r.sentiment === Sentiment.POSITIVE).length },
      { name: 'Neutral', value: reviews.filter(r => r.sentiment === Sentiment.NEUTRAL).length },
      { name: 'Negative', value: reviews.filter(r => r.sentiment === Sentiment.NEGATIVE).length },
    ],
    topThemes: [
      { theme: 'Hygiene', count: 18 },
      { theme: 'Taste', count: 15 },
      { theme: 'Pricing', count: 12 },
      { theme: 'Storage', count: 8 },
    ],
    insights: "Sentiment is trending upwards, driven by the new citrus line. However, logistics complaints have increased in the NE region."
  };

  const handleAnalyzeSentiment = async (text: string) => {
    setIsLoading(true);
    try {
      const texts = text.split('\n').filter(t => t.trim().length > 0);
      const results = await gemini.analyzeSentiment(texts);
      
      const newReviews: Review[] = results.map((res: any, i: number) => ({
        id: `NEW-${Date.now()}-${i}`,
        customerName: 'Direct Input',
        date: new Date().toISOString().split('T')[0],
        text: texts[i],
        ...res
      }));
      
      setReviews(prev => [...newReviews, ...prev]);
    } catch (error) {
      console.error("Sentiment analysis failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePredictChurn = async () => {
    setIsLoading(true);
    try {
      const results = await gemini.predictChurn(customers);
      setPredictions(results);
      
      const summary = await gemini.generateBusinessSummary(sentimentSummary, results);
      setExecutiveSummary(summary);
    } catch (error) {
      console.error("Churn prediction failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    handlePredictChurn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 size={20} /> },
    { id: 'sentiment', label: 'Sentiment Lab', icon: <PieChartIcon size={20} /> },
    { id: 'churn', label: 'Churn Radar', icon: <ShieldAlert size={20} /> },
  ];

  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Sidebar */}
      <aside className={`w-64 flex flex-col fixed inset-y-0 ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-r transition-colors z-50`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/20">
            FF
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">FruitFrost</h1>
            <p className="text-[10px] uppercase font-bold text-blue-500 tracking-widest">Insights Engine</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            <Settings size={18} /> Settings
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-rose-500 hover:bg-rose-50 rounded-lg transition-colors">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 transition-colors">
        <header className="flex justify-between items-center mb-8 sticky top-0 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md z-40 py-2">
          <div>
            <h2 className="text-2xl font-bold capitalize">{activeTab} Dashboard</h2>
            <p className="text-slate-500 text-sm">Welcome back, Insight Analyst.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search customers..." 
                className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white/50"
              />
            </div>
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold">Alex Chen</p>
                <p className="text-[10px] text-slate-500 uppercase">Founder</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                <User size={20} className="text-slate-500" />
              </div>
            </div>
          </div>
        </header>

        {activeTab === 'overview' && (
          <OverviewTab 
            sentimentSummary={sentimentSummary} 
            churnPredictions={predictions} 
            executiveSummary={executiveSummary}
          />
        )}

        {activeTab === 'sentiment' && (
          <SentimentTab 
            reviews={reviews} 
            onAnalyze={handleAnalyzeSentiment}
            isLoading={isLoading}
          />
        )}

        {activeTab === 'churn' && (
          <ChurnTab 
            customers={customers} 
            predictions={predictions} 
            onPredict={handlePredictChurn}
            isLoading={isLoading}
          />
        )}

        {/* Floating loading overlay for big operations */}
        {isLoading && (
          <div className="fixed inset-0 bg-white/40 dark:bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center z-[100]">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col items-center gap-4 max-w-sm text-center">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center text-blue-600 font-bold text-xs uppercase">AI</div>
              </div>
              <div>
                <h3 className="font-bold text-lg">Harnessing Gemini AI</h3>
                <p className="text-sm text-slate-500 mt-1">Processing complex datasets to extract business value and predict risk patterns.</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
