
import React from 'react';
import { Card } from '../ui/Card';
import { CustomerData, ChurnPrediction, RiskLevel } from '../../types';
import { TrendingUp, UserCheck, ShieldAlert, Sparkles, ChevronRight } from 'lucide-react';

interface ChurnTabProps {
  customers: CustomerData[];
  predictions: ChurnPrediction[];
  onPredict: () => void;
  isLoading: boolean;
}

export const ChurnTab: React.FC<ChurnTabProps> = ({ customers, predictions, onPredict, isLoading }) => {
  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH: return 'text-rose-600 bg-rose-50 border-rose-100';
      case RiskLevel.MEDIUM: return 'text-amber-600 bg-amber-50 border-amber-100';
      case RiskLevel.LOW: return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Retention Intelligence</h2>
            <p className="text-xs text-slate-500">AI-driven churn prediction using transaction signals.</p>
          </div>
        </div>
        <button 
          onClick={onPredict}
          disabled={isLoading}
          className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-slate-800 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {isLoading ? 'Running Prediction...' : <><Sparkles size={18} /> Update Predictions</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk List */}
        <div className="lg:col-span-8">
          <Card title="Customer Churn Radar" subtitle="Prioritized list of customers by risk level">
            <div className="space-y-4">
              {predictions.map((p) => {
                const customer = customers.find(c => c.id === p.customerId);
                return (
                  <div key={p.customerId} className="group p-4 border border-slate-100 rounded-xl hover:border-blue-200 transition-all bg-slate-50/30">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${p.riskLevel === RiskLevel.HIGH ? 'bg-rose-100 text-rose-600' : 'bg-slate-200 text-slate-500'}`}>
                          {customer?.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800">{customer?.name}</h4>
                          <p className="text-xs text-slate-400">ID: {p.customerId} • {customer?.segment}</p>
                        </div>
                      </div>

                      <div className="flex gap-8">
                        <div className="text-center">
                          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Churn Prob.</p>
                          <p className={`text-xl font-bold ${p.probability > 70 ? 'text-rose-600' : 'text-slate-700'}`}>{p.probability}%</p>
                        </div>
                        <div className={`px-4 py-2 rounded-lg border flex flex-col items-center justify-center ${getRiskColor(p.riskLevel)}`}>
                          <span className="text-[10px] uppercase font-bold tracking-tight">{p.riskLevel}</span>
                        </div>
                        <button className="p-2 text-slate-300 hover:text-blue-500 transition-colors">
                          <ChevronRight />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white p-3 rounded-lg border border-slate-100">
                        <p className="text-[10px] uppercase font-bold text-slate-400 mb-2 flex items-center gap-1">
                          <ShieldAlert size={10} /> Key Churn Drivers
                        </p>
                        <ul className="text-xs space-y-1 text-slate-600">
                          {p.drivers.map((d, i) => <li key={i} className="flex gap-2"><span>•</span> {d}</li>)}
                        </ul>
                      </div>
                      <div className="bg-white p-3 rounded-lg border border-slate-100">
                        <p className="text-[10px] uppercase font-bold text-blue-500 mb-2 flex items-center gap-1">
                          <UserCheck size={10} /> AI Recommendations
                        </p>
                        <ul className="text-xs space-y-1 text-slate-600">
                          {p.recommendations.map((r, i) => <li key={i} className="flex gap-2"><span className="text-blue-500">→</span> {r}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
              {predictions.length === 0 && (
                <div className="py-20 text-center border-2 border-dashed border-slate-100 rounded-xl">
                  <p className="text-slate-400 italic">Predict churn risk to see customer breakdown.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-4 space-y-6">
          <Card title="Immediate Actions" className="bg-slate-900 text-white" subtitle="High-priority retention tasks">
            <div className="space-y-4 mt-4">
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <p className="text-xs font-bold text-blue-400 uppercase tracking-widest">High Probability</p>
                <p className="text-sm font-medium mt-1">Contact "The Ice Lounge" regarding storage concerns.</p>
                <button className="mt-2 text-xs text-white/60 underline">Mark as complete</button>
              </div>
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">Pricing Signal</p>
                <p className="text-sm font-medium mt-1">Review tier discounts for "Sky Bar Group".</p>
                <button className="mt-2 text-xs text-white/60 underline">Mark as complete</button>
              </div>
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Success Story</p>
                <p className="text-sm font-medium mt-1">Upsell new Citrus Mist cubes to "Grand Hotel".</p>
                <button className="mt-2 text-xs text-white/60 underline">Mark as complete</button>
              </div>
            </div>
          </Card>

          <Card title="Model Health" subtitle="XAI Performance Metrics">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Accuracy</span>
                <span className="font-bold">92.4%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[92%]"></div>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Recall</span>
                <span className="font-bold">88.1%</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[88%]"></div>
              </div>
              <p className="text-[10px] text-slate-400 mt-4 leading-relaxed italic">
                Our AI model uses random forest features with Gemini-assisted semantic parsing for 12.5% better predictive lift.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
