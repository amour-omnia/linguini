
import React, { useState, useRef, useEffect } from 'react';
import { ConversationTurn } from './types';
import { getItalianResponse } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { useAudioPlayer } from './hooks/useAudioPlayer';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ConversationTurn[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { playSpeech, isPlaying } = useAudioPlayer();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ConversationTurn = {
      role: 'user',
      content: inputValue,
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const data = await getItalianResponse(inputValue, messages);
      
      const assistantMessage: ConversationTurn = {
        role: 'assistant',
        content: data.response.en,
        translation: data.translatedText,
        responseIt: data.response.it,
        responseEn: data.response.en,
        verbs: data.breakdown.verbs,
        nouns: data.breakdown.nouns,
        followUpIt: data.followUp.it,
        followUpEn: data.followUp.en,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error fetching response:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 py-4 px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Linguini</h1>
            <p className="text-[10px] uppercase tracking-widest text-emerald-600 font-bold">Il Tuo Amico Italiano</p>
          </div>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-xs text-slate-400 flex items-center justify-end">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
            Voce Attiva
          </p>
          <p className="text-sm font-medium text-slate-600 italic">"Cose quotidiane"</p>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-hidden relative">
        <div 
          ref={scrollRef}
          className="h-full overflow-y-auto px-4 py-8 md:px-20 lg:px-64 scroll-smooth"
        >
          {messages.length === 0 && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 opacity-60">
              <div className="serif text-4xl text-slate-400 max-w-md">
                Benvenuto! Cosa vuoi dire in italiano oggi?
              </div>
              <p className="text-slate-500 max-w-sm">
                Write something you'd like to say in Italian. I'll translate it and you can click the speaker icons to hear it spoken!
              </p>
              <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                {['I am looking for coffee', 'Tell me about Rome', 'I want to learn cooking', 'How is the weather?'].map(prompt => (
                  <button 
                    key={prompt}
                    onClick={() => { setInputValue(prompt); }}
                    className="bg-white border border-slate-200 p-3 rounded-xl text-sm hover:bg-emerald-50 hover:border-emerald-200 transition-colors text-slate-600"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((turn, idx) => (
            <ChatMessage 
              key={idx} 
              turn={turn} 
              onPlay={playSpeech} 
              currentlyPlaying={isPlaying}
            />
          ))}

          {isLoading && (
            <div className="flex justify-start mb-10 animate-pulse">
              <div className="max-w-[90%] w-full">
                <div className="bg-white/50 border border-slate-100 p-8 rounded-2xl rounded-tl-none shadow-sm space-y-4">
                  <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                  <div className="h-8 bg-slate-200 rounded w-3/4"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-20 bg-slate-200 rounded"></div>
                    <div className="h-20 bg-slate-200 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Input Section */}
      <footer className="bg-white border-t border-slate-200 p-4 md:p-6">
        <form 
          onSubmit={handleSendMessage}
          className="max-w-4xl mx-auto relative group"
        >
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type what you want to say in English..."
            className="w-full bg-slate-100 border-none rounded-2xl px-6 py-4 pr-16 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-slate-800 placeholder-slate-400"
          />
          <button 
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className={`absolute right-2 top-2 bottom-2 px-4 rounded-xl flex items-center justify-center transition-all ${
              inputValue.trim() && !isLoading 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                : 'bg-slate-200 text-slate-400'
            }`}
          >
            {isLoading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            )}
          </button>
        </form>
        <p className="text-center text-[10px] text-slate-400 mt-3 font-medium uppercase tracking-widest">
          Clicca sulle icone degli altoparlanti per ascoltare
        </p>
      </footer>
    </div>
  );
};

export default App;
