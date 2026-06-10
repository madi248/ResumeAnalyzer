import React from 'react';
import { motion } from 'motion/react';
import { FileUpload } from './FileUpload';
import { CheckCircle2, Zap, BarChart3, ArrowRight, Target, Shield, Star, Sparkles } from 'lucide-react';

interface LandingPageProps {
  onUpload: (text: string, fileName: string) => void;
  isProcessing: boolean;
  error: string | null;
}

export function LandingPage({ onUpload, isProcessing, error }: LandingPageProps) {
  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ willChange: 'transform' }}
            className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-indigo-200/30 rounded-full blur-[100px] mix-blend-multiply"
          />
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              x: [0, 100, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            style={{ willChange: 'transform' }}
            className="absolute top-[10%] -right-[10%] w-[60vw] h-[60vw] bg-violet-200/30 rounded-full blur-[100px] mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                Is your resume <br />
                <span className="relative inline-block">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 animate-gradient-x">
                    ATS ready?
                  </span>
                  <motion.span
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute bottom-2 left-0 h-4 bg-indigo-100/50 -z-10 -rotate-2"
                  ></motion.span>
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
                Stop getting rejected by bots. Get an instant, AI-powered analysis with actionable feedback to help you land your dream job.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative max-w-2xl mx-auto"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-[2rem] blur opacity-20 animate-pulse" style={{ willChange: 'opacity' }}></div>
              <div className="relative bg-white/80 backdrop-blur-xl p-2 rounded-[1.8rem] shadow-2xl shadow-indigo-200/40 border border-white/50">
                <FileUpload onUpload={onUpload} isProcessing={isProcessing} />
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100"
                  >
                    {error}
                  </motion.div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 flex items-center justify-center gap-8 text-sm text-slate-500"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>No sign-up required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>100% Free Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>Private & Secure</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section with Scroll Animation */}
      <section className="py-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Resumes Analyzed', value: '50k+', icon: <FileText className="w-6 h-6" /> },
              { label: 'Success Rate', value: '94%', icon: <Target className="w-6 h-6" /> },
              { label: 'Avg Score Boost', value: '35%', icon: <BarChart3 className="w-6 h-6" /> },
              { label: 'Time Saved', value: '5hrs+', icon: <Zap className="w-6 h-6" /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent group-hover:to-white transition-all">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-400 group-hover:text-indigo-300 transition-colors">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid with Hover Effects */}
      <section id="features" className="py-16 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-slate-900 mb-6"
            >
              Why use ResumeAI?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600"
            >
              Most resumes never reach a human recruiter. Our AI helps you beat the Applicant Tracking Systems (ATS) and stand out.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Target className="w-8 h-8 text-white" />,
                title: "ATS Scoring",
                desc: "Get a precise score (0-100) representing how well your resume parses and matches industry standards.",
                color: "bg-blue-500"
              },
              {
                icon: <Zap className="w-8 h-8 text-white" />,
                title: "Skill Gap Analysis",
                desc: "Identify missing keywords and skills that recruiters in your industry are specifically looking for.",
                color: "bg-amber-500"
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-white" />,
                title: "Actionable Feedback",
                desc: "Don't just get a score. Get specific, line-by-line suggestions on how to improve your bullet points.",
                color: "bg-emerald-500"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-indigo-100/50 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center shadow-lg mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="how-it-works" className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-8">How it works</h2>
              <div className="space-y-12">
                {[
                  {
                    step: "01",
                    title: "Upload your resume",
                    desc: "Drag and drop your PDF or DOCX file. We support all standard formats."
                  },
                  {
                    step: "02",
                    title: "AI Analysis",
                    desc: "Our advanced Gemini AI scans your resume against thousands of job descriptions and best practices."
                  },
                  {
                    step: "03",
                    title: "Get Results",
                    desc: "Receive a detailed report with your ATS score and a checklist of improvements."
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-slate-50 text-slate-300 font-bold text-2xl flex items-center justify-center border border-slate-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-[2.5rem] rotate-6 opacity-20 blur-2xl pointer-events-none" style={{ willChange: 'transform' }}></div>
              <div className="relative bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100">
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-100"></div>
                      <div>
                        <div className="h-4 w-32 bg-slate-100 rounded mb-2"></div>
                        <div className="h-3 w-20 bg-slate-50 rounded"></div>
                      </div>
                    </div>
                    <div className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Score: 92</div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3 mb-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        <span className="font-medium text-slate-900">Strong Action Verbs</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '85%' }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-green-500"
                        />
                      </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-3 mb-2">
                        <Target className="w-5 h-5 text-indigo-500" />
                        <span className="font-medium text-slate-900">Keyword Match</span>
                      </div>
                      <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: '70%' }}
                          transition={{ duration: 1, delay: 0.7 }}
                          className="h-full bg-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" style={{ willChange: 'transform' }}></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold text-white mb-8"
          >
            Ready to land your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">dream job?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-400 mb-12"
          >
            Join thousands of job seekers who have optimized their resumes with AI.
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg shadow-white/10"
          >
            Analyze My Resume Now
          </motion.button>
        </div>
      </section>
    </div>
  );
}

// Helper component for icons used in the new design
function FileText({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /></svg>
  );
}
