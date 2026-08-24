import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Facebook, Github, Send, CheckCircle2, Terminal, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactProps {
  initialService?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialService }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: initialService || 'Data Analytics & Dashboards',
    budget: '$500 - $1,500',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              CONTACT ME
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Direct communication channel for freelance projects, business consulting, and custom system inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Details & Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h3 className="text-2xl font-extrabold text-white">
                Lester Maglia
              </h3>
              <p className="font-mono text-xs text-blue-400 font-bold uppercase tracking-wider">
                Data Analyst | Automation & Business Systems Specialist
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Available for freelance projects, remote system development, Google Workspace automation, and business analytics consulting worldwide.
              </p>
            </div>

            {/* Direct Contact List */}
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded bg-[#121214] border border-[#27272a] flex items-center space-x-3 text-zinc-300 hover:border-blue-500/40 transition-colors">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase block">Direct Email</span>
                  <a href={`mailto:${PORTFOLIO_DATA.personalInfo.contact.email}`} className="text-white hover:text-blue-400 font-bold">
                    {PORTFOLIO_DATA.personalInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#121214] border border-[#27272a] flex items-center space-x-3 text-zinc-300 hover:border-blue-500/40 transition-colors">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase block">Phone / WhatsApp</span>
                  <span className="text-white font-bold">{PORTFOLIO_DATA.personalInfo.contact.phone}</span>
                </div>
              </div>

              <div className="p-3.5 rounded bg-[#121214] border border-[#27272a] flex items-center space-x-3 text-zinc-300 hover:border-blue-500/40 transition-colors">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase block">Location</span>
                  <span className="text-white font-bold">{PORTFOLIO_DATA.personalInfo.contact.location}</span>
                </div>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="pt-2">
              <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-3">Professional Profiles:</span>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                <a
                  href={PORTFOLIO_DATA.personalInfo.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors flex items-center justify-center space-x-2"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.personalInfo.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors flex items-center justify-center space-x-2"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.personalInfo.contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors flex items-center justify-center space-x-2"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-8 shadow-2xl tech-border">
              
              <div className="flex items-center space-x-2 pb-4 mb-6 border-b border-[#27272a]">
                <Terminal className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-extrabold text-white uppercase font-mono">
                  PROJECT INQUIRY FORM
                </h3>
              </div>

              {submitted ? (
                <div className="bg-[#09090b] p-6 rounded border border-emerald-500/40 text-center space-y-4 font-mono animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Inquiry Received!</h4>
                  <p className="text-xs text-zinc-300 font-sans max-w-md mx-auto">
                    Thank you, <strong className="text-white">{formData.name}</strong>. Your project inquiry for <strong className="text-blue-400">{formData.projectType}</strong> has been logged. Lester will review your requirements and respond within 24 hours.
                  </p>
                  <div className="p-3 rounded bg-[#121214] border border-[#27272a] text-[11px] text-zinc-400 text-left space-y-1">
                    <div className="text-emerald-400 font-bold">// Confirmation Ticket:</div>
                    <div>Name: {formData.name}</div>
                    <div>Email: {formData.email}</div>
                    <div>Project: {formData.projectType} ({formData.budget})</div>
                  </div>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', company: '', projectType: 'Data Analytics & Dashboards', budget: '$500 - $1,500', message: '' });
                    }}
                    className="px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-mono uppercase cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-zinc-400 font-semibold block">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-3 rounded bg-[#09090b] border border-[#27272a] text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-zinc-400 font-semibold block">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-3 rounded bg-[#09090b] border border-[#27272a] text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-zinc-400 font-semibold block">Company / Organization</label>
                      <input
                        type="text"
                        placeholder="Acme Corp"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full p-3 rounded bg-[#09090b] border border-[#27272a] text-white focus:border-blue-500 focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-zinc-400 font-semibold block">Project Type *</label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full p-3 rounded bg-[#09090b] border border-[#27272a] text-white focus:border-blue-500 focus:outline-none"
                      >
                        <option>Data Analytics & Reporting</option>
                        <option>Dashboard Development (Looker / Power BI)</option>
                        <option>Google Sheets Automation System</option>
                        <option>Web Application Development</option>
                        <option>Finance & Accounting System</option>
                        <option>Website Development</option>
                        <option>Custom Workflow Integration</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-semibold block">Estimated Budget Range</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full p-3 rounded bg-[#09090b] border border-[#27272a] text-white focus:border-blue-500 focus:outline-none"
                    >
                      <option>&lt; $500 USD (Small Script / Sheet Fix)</option>
                      <option>$500 - $1,500 USD (Full Automated Sheet / Dashboard)</option>
                      <option>$1,500 - $3,000 USD (Multi-Module App / System)</option>
                      <option>$3,000+ USD (Enterprise Architecture / Custom Portal)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-semibold block">Project Details / Business Problem *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your data sources, manual bottlenecks, or what you'd like to build..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-3 rounded bg-[#09090b] border border-[#27272a] text-white focus:border-blue-500 focus:outline-none font-sans text-xs"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded bg-blue-600 hover:bg-blue-500 text-white font-extrabold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-blue-600/30"
                  >
                    {isSubmitting ? (
                      <span>Encrypting & Dispatching...</span>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
