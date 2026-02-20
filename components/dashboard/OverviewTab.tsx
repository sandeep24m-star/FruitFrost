
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card } from '../ui/Card';
import { Sentiment, RiskLevel, ChurnPrediction, SentimentSummary } from '../../types';
import { AlertCircle, TrendingDown, MessageSquare, Activity } from 'lucide-react';

interface OverviewTabProps {
  sentimentSummary: SentimentSummary;
  churnPredictions: ChurnPrediction[];
  executiveSummary: string;
}

const COLORS = {
  Positive: '#10b981',
  Neutral: '#94a3b8',
  Negative: '#ef4444',
  'Low Risk': '#10b981',
  'Medium Risk': '#f59e0b',
  'High Risk': '#ef4444'
};

export const OverviewTab: React.FC<OverviewTabProps> = ({ sentimentSummary, churnPredictions, executiveSummary }) => {
  const riskCounts = churnPredictions.reduce((acc: any, curr) => {
    acc[curr.riskLevel] = (acc[curr.riskLevel] || 0) + 1;
    return acc;
  }, {});

  const riskData = [
    { name: RiskLevel.LOW, value: riskCounts[RiskLevel.LOW] || 0 },
    { name: RiskLevel.MEDIUM, value: riskCounts[RiskLevel.MEDIUM] || 0 },
    { name: RiskLevel.HIGH, value: riskCounts[RiskLevel.HIGH] || 0 },
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard 
          icon={<MessageSquare className="text-blue-500" />} 
          label="Total Feedback" 
          value="156" 
          trend="+12% from last month" 
        />
        <MetricCard 
          icon={<AlertCircle className="text-red-500" />} 
          label="High Risk Clients" 
          value={riskCounts[RiskLevel.HIGH] || 0} 
          trend="Action required" 
        />
        <MetricCard 
          icon={<TrendingDown className="text-emerald-500" />} 
          label="Retention Rate" 
          value="94.2%" 
          trend="+0.5%" 
        />
        <MetricCard 
          icon={<Activity className="text-purple-500" />} 
          label="Avg. Churn Prob." 
          value={`${Math.round(churnPredictions.reduce((a, b) => a + b.probability, 0) / churnPredictions.length || 0)}%`} 
          trend="System prediction" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sentiment Distribution */}
        <Card title="Sentiment Distribution" subtitle="Customer feedback breakdown">
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentSummary.distribution}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sentimentSummary.distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Churn Risk Breakdown */}
        <Card title="Churn Risk Segments" subtitle="Predicted vulnerability levels">
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {riskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Executive Summary */}
        <Card title="AI Executive Insights" className="lg:col-span-1 border-l-4 border-l-blue-500">
          <div className="prose prose-sm text-slate-600 space-y-3 whitespace-pre-line italic">
            {executiveSummary || "Loading AI insights..."}
          </div>
          <button className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-700 underline">
            Download Detailed Report (PDF)
          </button>
        </Card>
      </div>

      <Card title="Top Concern Categories" subtitle="Identified recurring themes in complaints">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sentimentSummary.topThemes.map((theme, i) => (
            <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{theme.theme}</span>
              <div className="text-2xl font-bold text-slate-700 mt-1">{theme.count}</div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2">
                <div 
                  className="bg-blue-400 h-1.5 rounded-full" 
                  style={{ width: `${Math.min(100, (theme.count / 20) * 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

const MetricCard = ({ icon, label, value, trend }: any) => (
  <Card className="!p-0">
    <div className="p-4 flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
      </div>
      <div className="p-3 bg-slate-50 rounded-lg">
        {icon}
      </div>
    </div>
    <div className="px-4 py-2 bg-slate-50 border-t border-slate-100">
      <p className="text-xs text-slate-400 font-medium">{trend}</p>
    </div>
  </Card>
);
