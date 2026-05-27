import React, { useState, useRef, useEffect } from 'react';
import { Send, Sprout, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface ChatMessage {
  role: 'user' | 'system';
  message: string;
}

export default function ChatView() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('agromind_chat_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load chat history', e);
      }
    }
    return [
      { role: 'system', message: 'Olá! Sou o AgroMind AI, seu agrônomo digital focado na realidade de Moçambique. Como posso ajudar com sua plantação ou com os desafios climáticos da nossa região hoje?' }
    ];
  });
  
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load chat history from Firebase
  useEffect(() => {
    if (!user) return;
    async function loadChat() {
      try {
        const docRef = doc(db, 'users', user!.uid, 'chatData', 'default');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.messages && data.messages.length > 0) {
            setMessages(data.messages);
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${user!.uid}/chatData/default`);
      }
    }
    loadChat();
  }, [user]);

  // Persist chat history changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    
    if (user) {
      try {
        const docRef = doc(db, 'users', user.uid, 'chatData', 'default');
        setDoc(docRef, {
          userId: user.uid,
          messages: messages,
          updatedAt: Date.now()
        }).catch(err => handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/chatData/default`));
      } catch (err) {
        console.error(err);
      }
    } else {
      localStorage.setItem('agromind_chat_history', JSON.stringify(messages));
    }
  }, [messages, user]);

  const clearChat = () => {
    setMessages([
      { role: 'system', message: 'Olá! Sou o AgroMind AI, seu agrônomo digital focado na realidade de Moçambique. Como posso ajudar com sua plantação ou com os desafios climáticos da nossa região hoje?' }
    ]);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', message: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMessage,
          chatHistory: messages.filter(m => m.role !== 'system' || m.message !== 'Olá! Sou o AgroMind AI, seu agrônomo digital. Como posso ajudar com sua plantação hoje?') // skip greeting maybe, or keep it
        })
      });

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'system', message: data.text || 'Erro na resposta.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'system', message: 'Desculpe, ocorreu um erro de conexão.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] md:h-full max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <header className="bg-emerald-500 p-4 shrink-0 flex justify-between items-center text-white">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-lg">Agrônomo Virtual</h2>
            <p className="text-emerald-100 text-xs font-medium">Sempre online para ajudar sua safra</p>
          </div>
        </div>
        <button onClick={clearChat} className="text-xs bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg font-medium transition-colors">
          Limpar
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-sm' 
                  : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{msg.message}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start animate-in fade-in">
            <div className="bg-white border border-slate-200 text-slate-500 rounded-2xl rounded-tl-sm p-4 flex gap-2 items-center shadow-sm">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Analisando base de dados agronômica...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100 shrink-0">
        <div className="flex bg-slate-50 border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-transparent transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Digite seu problema (ex: Meu tomateiro está amarelando...)"
            className="flex-1 max-h-32 min-h-14 p-4 bg-transparent resize-none outline-none text-slate-700 placeholder:text-slate-400"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="p-4 text-emerald-600 hover:bg-emerald-50 disabled:opacity-50 disabled:hover:bg-transparent transition-colors flex items-center justify-center shrink-0"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
        <p className="text-center text-xs text-slate-400 mt-3 font-medium">As respostas são geradas por IA. Consulte um agrônomo em dúvidas graves.</p>
      </div>
    </div>
  );
}
