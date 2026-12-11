import React, { useEffect, useState } from 'react';
import { BarChart3, Cpu, ShieldCheck, Info } from 'lucide-react';
import { apiRequest } from '../services/api';

export default function MlInsightsPage() {
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/ml/metrics')
      .then((d) => setMetrics(d))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold flex items-center gap-2">
          <Cpu className="w-6 h-6 text-brand-600" />
          Machine Learning Architecture & Model Comparison
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Transparent 2-Stage Pipeline: Stage-1 Rule-Based Engine determines eligibility; Stage-2 Scikit-learn Classifier ranks eligible schemes by relevance.
        </p>
      </div>

      {/* 2-Stage Pipeline Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="text-xs font-bold text-brand-600 uppercase">Stage 1: Mandatory Rules</div>
          <h3 className="font-bold mt-1">Rule-Based Eligibility Engine</h3>
          <p className="text-xs text-slate-500 mt-1">
            Evaluates age, income, gender, caste, state, occupation, and disability rules deterministically. ML never overrides a failed mandatory condition.
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="text-xs font-bold text-emerald-600 uppercase">Stage 2: ML Ranking</div>
          <h3 className="font-bold mt-1">Decision Tree & Random Forest</h3>
          <p className="text-xs text-slate-500 mt-1">
            Trained with balanced class weights (`class_weight=&apos;balanced&apos;`), stratified 75/25 split, and 5-fold cross-validation.
          </p>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
          <div className="text-xs font-bold text-amber-600 uppercase">Stage 3: Official Authority</div>
          <h3 className="font-bold mt-1">Government Portal Verification</h3>
          <p className="text-xs text-slate-500 mt-1">
            Final eligibility and sanction are strictly decided by the concerned Maharashtra or Central Government authority.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
          {error}
        </div>
      )}

      {metrics && (
        <>
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-slate-900 border border-blue-200 dark:border-slate-800 text-xs flex gap-2.5">
            <Info className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
            <div>
              <strong>Dataset & Evaluation Methodology ({metrics.dataset_info.total_samples} samples, {metrics.dataset_info.schemes_covered} schemes):</strong>{' '}
              {metrics.dataset_info.methodology_note}
            </div>
          </div>

          {/* Model Comparison Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 overflow-x-auto">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-brand-600" /> Model Evaluation Comparison
            </h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
                  <th className="py-2 pr-4">Model</th>
                  <th className="py-2 px-3">Accuracy</th>
                  <th className="py-2 px-3">Precision</th>
                  <th className="py-2 px-3">Recall</th>
                  <th className="py-2 px-3">F1-Score</th>
                  <th className="py-2 px-3">5-Fold CV F1</th>
                  <th className="py-2 px-3">Confusion Matrix [[TN, FP], [FN, TP]]</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {[metrics.models.decision_tree, metrics.models.random_forest].map((m) => (
                  <tr key={m.model_name}>
                    <td className="py-3 pr-4 font-bold flex items-center gap-2">
                      {m.model_name}
                      {metrics.recommended_production_model === m.model_name && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-800">
                          Recommended
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-3">{(m.accuracy * 100).toFixed(2)}%</td>
                    <td className="py-3 px-3">{(m.precision * 100).toFixed(2)}%</td>
                    <td className="py-3 px-3">{(m.recall * 100).toFixed(2)}%</td>
                    <td className="py-3 px-3 font-bold text-brand-600">{(m.f1_score * 100).toFixed(2)}%</td>
                    <td className="py-3 px-3">{(m.cv_mean_f1 * 100).toFixed(2)}%</td>
                    <td className="py-3 px-3 font-mono text-xs">{JSON.stringify(m.confusion_matrix)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Feature Importance */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" /> Top Random Forest Feature Importances
            </h2>
            <div className="space-y-3">
              {metrics.top_feature_importances.map((f) => (
                <div key={f.feature} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{f.feature}</span>
                    <span>{(f.importance * 100).toFixed(2)}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-600 rounded-full"
                      style={{ width: `${Math.min(100, f.importance * 350)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
