import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from 'recharts';
import { AlertTriangle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import clsx from 'clsx';
import type { AnalysisResult } from '../services/gemini';

interface DashboardProps {
  result: AnalysisResult;
  fileName: string;
  onReset: () => void;
}

export function Dashboard({ result, fileName, onReset }: DashboardProps) {
  const scoreData = [
    { name: 'Score', value: result.atsScore },
    { name: 'Remaining', value: 100 - result.atsScore },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981'; // Green
    if (score >= 60) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  const COLORS = [getScoreColor(result.atsScore), '#e2e8f0'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, type: 'spring', bounce: 0.3 }}
      className="w-full max-w-6xl mx-auto px-4 space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analysis Report</h1>
          <p className="text-slate-500 text-sm mt-1">File: {fileName}</p>
        </div>
        <button
          onClick={onReset}
          className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
        >
          Analyze Another
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Score Card */}
        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6, type: 'spring', bounce: 0.4 }}
          whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)' }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center transition-all"
        >
          <h2 className="text-lg font-semibold text-slate-700 mb-4">ATS Score</h2>
          <div className="h-64 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={scoreData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  stroke="none"
                >
                  {scoreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                  <Label
                    value={`${result.atsScore}`}
                    position="center"
                    className="text-4xl font-bold fill-slate-900"
                  />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-xs text-slate-500 mt-16">/ 100</span>
            </div>
          </div>
          <p className="text-center text-slate-600 mt-2 px-4 text-sm">
            {result.summary}
          </p>
        </motion.div>

        {/* Key Findings */}
        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6, type: 'spring', bounce: 0.4 }}
          whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)' }}
          className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 transition-all"
        >
          <h2 className="text-lg font-semibold text-slate-700 mb-6">Critical Insights</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">
                Missing Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.keywordsMissing.length > 0 ? (
                  result.keywordsMissing.map((keyword, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-red-50 text-red-700 text-sm rounded-full border border-red-100"
                    >
                      {keyword}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-400 text-sm italic">None detected</span>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-3">
                Skill Gaps
              </h3>
              <ul className="space-y-2">
                {result.skillGaps.length > 0 ? (
                  result.skillGaps.map((gap, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-600">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
                      {gap}
                    </li>
                  ))
                ) : (
                  <li className="text-slate-400 text-sm italic">No major gaps found</li>
                )}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Improvements List */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6, type: 'spring', bounce: 0.3 }}
        whileHover={{ boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)' }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden transition-all"
      >
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-semibold text-slate-700">Action Plan</h2>
        </div>
        <div className="divide-y divide-slate-100">
          {result.improvements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1, type: 'spring', stiffness: 300, damping: 24 }}
              whileHover={{
                x: 8,
                backgroundColor: 'var(--tw-colors-slate-50)',
                transition: { type: 'spring', stiffness: 400, damping: 25 }
              }}
              className="p-6 transition-colors group cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={clsx(
                        'px-2 py-0.5 text-xs font-medium rounded-md uppercase tracking-wide',
                        item.priority === 'High'
                          ? 'bg-red-100 text-red-700'
                          : item.priority === 'Medium'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-blue-100 text-blue-700'
                      )}
                    >
                      {item.priority} Priority
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      {item.section}
                    </span>
                  </div>
                  <p className="text-slate-700">{item.suggestion}</p>
                </div>
                <motion.div
                  whileHover={{ x: 5 }}
                >
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-500 transition-colors ml-4 mt-1" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="text-center text-xs text-slate-400 mt-8 pb-4">
        <p>
          This analysis is generated by AI and should be used as a guide.
          ATS scoring algorithms vary by company.
        </p>
      </div>
    </motion.div>
  );
}
