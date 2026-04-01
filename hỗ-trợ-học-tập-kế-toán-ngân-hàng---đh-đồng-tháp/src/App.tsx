/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  MessageSquare, 
  ChevronRight, 
  GraduationCap, 
  LayoutDashboard, 
  Send, 
  Loader2, 
  Menu, 
  X,
  FileText,
  HelpCircle,
  ArrowRight,
  School
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { GoogleGenAI } from "@google/genai";
import { BANKING_MODULES, BankingModule } from './constants';
import { cn } from './lib/utils';

// Initialize AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'module' | 'assistant'>('dashboard');
  const [selectedModule, setSelectedModule] = useState<BankingModule | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Chào bạn! Mình là trợ lý học tập Kế toán Ngân hàng. Bạn cần mình giải bài tập hay giải thích lý thuyết nào không?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isTyping) return;

    const userMsg = inputMessage.trim();
    setInputMessage('');
    setChatMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: "Bạn là một giảng viên chuyên ngành Kế toán Ngân hàng tại Đại học Đồng Tháp. Hãy trả lời các câu hỏi của sinh viên một cách chuyên nghiệp, chính xác, sử dụng các thuật ngữ kế toán ngân hàng Việt Nam. Nếu là bài tập, hãy hướng dẫn định khoản chi tiết (Nợ/Có).",
        }
      });

      setChatMessages(prev => [...prev, { role: 'assistant', content: response.text || 'Xin lỗi, mình gặp chút trục trặc. Bạn thử lại nhé!' }]);
    } catch (error) {
      console.error(error);
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Có lỗi xảy ra khi kết nối với AI.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-orange-600 font-semibold tracking-wider uppercase text-xs">
          <School size={16} />
          Đại học Đồng Tháp
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">Hệ thống Hỗ trợ Học tập Kế toán Ngân hàng</h1>
        <p className="text-gray-500 max-w-2xl">Chào mừng bạn đến với nền tảng học tập chuyên sâu dành cho sinh viên ngành Kế toán. Hãy chọn một học phần để bắt đầu.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BANKING_MODULES.map((module) => (
          <motion.div
            key={module.id}
            whileHover={{ y: -4 }}
            className="group p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer"
            onClick={() => {
              setSelectedModule(module);
              setActiveTab('module');
            }}
          >
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{module.title}</h3>
            <p className="text-gray-500 text-sm line-clamp-2 mb-4">{module.description}</p>
            <div className="flex items-center text-orange-600 font-medium text-sm">
              Bắt đầu học <ArrowRight size={16} className="ml-2" />
            </div>
          </motion.div>
        ))}

        <motion.div
          whileHover={{ y: -4 }}
          className="p-6 bg-gray-900 text-white rounded-2xl shadow-sm cursor-pointer flex flex-col justify-between"
          onClick={() => setActiveTab('assistant')}
        >
          <div>
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white mb-4">
              <MessageSquare size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Trợ lý AI</h3>
            <p className="text-gray-400 text-sm mb-4">Hỏi đáp lý thuyết, giải bài tập và ôn luyện cùng AI thông minh.</p>
          </div>
          <div className="flex items-center text-white font-medium text-sm">
            Trò chuyện ngay <ArrowRight size={16} className="ml-2" />
          </div>
        </motion.div>
      </div>
    </div>
  );

  const renderModuleContent = () => {
    if (!selectedModule) return null;

    return (
      <div className="space-y-8 max-w-4xl animate-in slide-in-from-bottom-4 duration-500">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className="text-sm text-gray-500 hover:text-orange-600 flex items-center gap-1 transition-colors"
        >
          <ChevronRight size={16} className="rotate-180" /> Quay lại Dashboard
        </button>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">{selectedModule.title}</h1>
          <p className="text-xl text-gray-500">{selectedModule.description}</p>
        </div>

        <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-2 text-orange-600 font-bold uppercase tracking-widest text-xs">
            <FileText size={16} /> Cơ sở lý thuyết
          </div>
          <div className="prose prose-orange max-w-none">
            <ReactMarkdown>{selectedModule.theory}</ReactMarkdown>
          </div>
        </section>

        {selectedModule.process && (
          <section className="space-y-6">
            <div className="flex items-center gap-2 text-orange-600 font-bold uppercase tracking-widest text-xs">
              <LayoutDashboard size={16} /> Quy trình nghiệp vụ
            </div>
            <div className="grid grid-cols-1 gap-4">
              {selectedModule.process.map((step, idx) => (
                <div key={idx} className="flex gap-4 items-start p-4 bg-orange-50 rounded-2xl border border-orange-100">
                  <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-gray-800 pt-1">{step}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-orange-600 font-bold uppercase tracking-widest text-xs">
            <GraduationCap size={16} /> Ví dụ minh họa
          </div>
          <div className="grid grid-cols-1 gap-6">
            {selectedModule.examples.map((ex, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="font-bold text-gray-900 mb-3">{ex.title}</h4>
                <div className="bg-gray-50 p-4 rounded-xl font-mono text-sm whitespace-pre-wrap text-gray-700">
                  {ex.content}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-orange-600 font-bold uppercase tracking-widest text-xs">
            <HelpCircle size={16} /> Bài tập tự luyện
          </div>
          <div className="grid grid-cols-1 gap-6">
            {selectedModule.exercises.map((ex, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                <p className="font-medium text-gray-800">Bài {idx + 1}: {ex.question}</p>
                <details className="group">
                  <summary className="list-none cursor-pointer text-orange-600 font-bold text-sm flex items-center gap-2">
                    <span className="group-open:rotate-90 transition-transform"><ChevronRight size={16} /></span>
                    Xem lời giải
                  </summary>
                  <div className="mt-4 p-4 bg-green-50 text-green-900 rounded-xl font-mono text-sm whitespace-pre-wrap border border-green-100">
                    {ex.solution}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  };

  const renderAssistant = () => (
    <div className="h-[calc(100vh-8rem)] flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
      <div className="p-6 border-bottom bg-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white">
            <MessageSquare size={20} />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Trợ lý Học tập AI</h2>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Đang trực tuyến
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {chatMessages.map((msg, idx) => (
          <div key={idx} className={cn("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[80%] p-4 rounded-2xl text-sm",
              msg.role === 'user' 
                ? "bg-orange-600 text-white rounded-tr-none" 
                : "bg-gray-100 text-gray-800 rounded-tl-none"
            )}>
              <div className="prose prose-sm max-w-none prose-invert">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-orange-600" />
              <span className="text-xs text-gray-500">AI đang suy nghĩ...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 border-t">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Nhập câu hỏi hoặc bài tập cần giải..."
            className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-600 transition-all"
          />
          <button
            onClick={handleSendMessage}
            disabled={isTyping}
            className="bg-orange-600 text-white p-3 rounded-xl hover:bg-orange-700 transition-colors disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex font-sans text-gray-900">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {!isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(true)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 w-72 bg-white border-r border-gray-100 z-50 transition-transform duration-300 transform",
        !isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-200">
                <GraduationCap size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight">Kế Toán NH</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-400">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                activeTab === 'dashboard' ? "bg-orange-50 text-orange-600" : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <LayoutDashboard size={20} /> Dashboard
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                activeTab === 'assistant' ? "bg-orange-50 text-orange-600" : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <MessageSquare size={20} /> Trợ lý AI
            </button>

            <div className="pt-6 pb-2 px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Học phần</div>
            {BANKING_MODULES.map((module) => (
              <button
                key={module.id}
                onClick={() => {
                  setSelectedModule(module);
                  setActiveTab('module');
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                  activeTab === 'module' && selectedModule?.id === module.id ? "bg-orange-50 text-orange-600" : "text-gray-500 hover:bg-gray-50"
                )}
              >
                <BookOpen size={20} /> {module.title}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t">
            <div className="p-4 bg-gray-50 rounded-2xl">
              <p className="text-xs font-bold text-gray-400 uppercase mb-2">Thông tin</p>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                Ứng dụng hỗ trợ học tập dành riêng cho sinh viên Kế toán - Đại học Đồng Tháp.
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30">
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden text-gray-500">
            <Menu size={24} />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-bold text-gray-900">Sinh viên DThU</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-tighter">Ngành Kế toán</span>
            </div>
            <div className="w-8 h-8 bg-gray-100 rounded-full border border-gray-200 flex items-center justify-center text-gray-500">
              <School size={16} />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'module' && renderModuleContent()}
            {activeTab === 'assistant' && renderAssistant()}
          </div>
        </div>
      </main>
    </div>
  );
}
