
import React from 'react';
import { ConversationTurn } from '../types';
import { AnalysisCard } from './AnalysisCard';

interface ChatMessageProps {
  turn: ConversationTurn;
  onPlay: (text: string, id: string) => void;
  currentlyPlaying: string | null;
}

const PlayIcon = ({ playing }: { playing: boolean }) => (
  playing ? (
    <svg className="animate-pulse w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
  ) : (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
    </svg>
  )
);

export const ChatMessage: React.FC<ChatMessageProps> = ({ turn, onPlay, currentlyPlaying }) => {
  const isUser = turn.role === 'user';
  const timestamp = turn.timestamp.toString();

  if (isUser) {
    return (
      <div className="flex justify-end mb-6">
        <div className="max-w-[80%] bg-emerald-700 text-white px-6 py-4 rounded-2xl rounded-tr-none shadow-lg relative group">
          <p className="text-sm font-light opacity-80 mb-1 flex justify-between items-center">
            In English
            <button 
              onClick={() => onPlay(turn.content, `${timestamp}-user`)}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-emerald-600 rounded"
              title="Ascolta"
            >
              <PlayIcon playing={currentlyPlaying === `${timestamp}-user`} />
            </button>
          </p>
          <p className="text-lg leading-relaxed">{turn.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start mb-10 animate-fade-in">
      <div className="max-w-[90%] w-full">
        <div className="bg-white border border-slate-100 p-6 rounded-2xl rounded-tl-none shadow-sm hover:shadow-md transition-shadow">
          <div className="mb-6 group">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2 flex items-center justify-between">
              Traduzione
              <button 
                onClick={() => onPlay(turn.translation || '', `${timestamp}-trans`)}
                className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-emerald-600 transition-colors"
                title="Ascolta Traduzione"
              >
                <PlayIcon playing={currentlyPlaying === `${timestamp}-trans`} />
              </button>
            </span>
            <p className="serif text-2xl text-slate-900 italic font-medium leading-tight">
              "{turn.translation}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="group">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 flex items-center justify-between">
                Italiano
                <button 
                  onClick={() => onPlay(turn.responseIt || '', `${timestamp}-it`)}
                  className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-emerald-600 transition-colors"
                  title="Ascolta Risposta"
                >
                  <PlayIcon playing={currentlyPlaying === `${timestamp}-it`} />
                </button>
              </span>
              <p className="text-slate-800 leading-relaxed font-medium">
                {turn.responseIt}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">English</span>
              <p className="text-slate-600 leading-relaxed italic">
                {turn.responseEn}
              </p>
            </div>
          </div>

          {turn.verbs && turn.nouns && (
            <AnalysisCard verbs={turn.verbs} nouns={turn.nouns} />
          )}

          <div className="mt-8 pt-6 border-t border-slate-50 bg-slate-50/50 -mx-6 -mb-6 px-6 pb-6 rounded-b-2xl group">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-3 flex items-center justify-between">
              Prossimo Passo
              <button 
                onClick={() => onPlay(turn.followUpIt || '', `${timestamp}-follow`)}
                className="p-1 hover:bg-slate-200/50 rounded text-slate-400 hover:text-emerald-600 transition-colors"
                title="Ascolta Domanda"
              >
                <PlayIcon playing={currentlyPlaying === `${timestamp}-follow`} />
              </button>
            </span>
            <div className="space-y-1">
              <p className="text-lg font-medium text-emerald-900">{turn.followUpIt}</p>
              <p className="text-sm text-slate-500 italic">{turn.followUpEn}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
