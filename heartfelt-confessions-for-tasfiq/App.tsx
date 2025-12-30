
import React, { useState, useEffect } from 'react';
import { AppState, ChatMessage } from './types';
import FloatingHearts from './components/FloatingHearts';
import { getLoveMuseResponse } from './services/geminiService';
import { Heart, Send, Mail, Sparkles, MessageCircle, ChevronRight, Lock } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.HOME);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [hasReplied, setHasReplied] = useState(false);

  const handleStart = () => setState(AppState.ENVELOPE);
  const handleOpenEnvelope = () => setState(AppState.LETTER);
  const handleConsultMuse = () => setState(AppState.MUSE);
  const handleGoToReply = () => setState(AppState.REPLY);

  const sendMessageToMuse = async () => {
    if (!userInput.trim()) return;

    const newMessage: ChatMessage = { role: 'user', text: userInput };
    const newHistory = [...chatHistory, newMessage];
    setChatHistory(newHistory);
    setUserInput('');
    setIsTyping(true);

    const aiResponse = await getLoveMuseResponse(chatHistory, userInput);
    
    setChatHistory([...newHistory, { role: 'model', text: aiResponse }]);
    setIsTyping(false);
  };

  const submitReply = () => {
    if (replyText.trim()) {
      setHasReplied(true);
      // In a real app, this would be saved to a database.
      // Here we simulate the final "thank you" state.
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden transition-all duration-700">
      <FloatingHearts />
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-200/30 rounded-full blur-3xl -z-10"></div>

      {state === AppState.HOME && (
        <div className="text-center z-10 max-w-md animate-fade-in">
          <div className="mb-6 flex justify-center">
            <div className="p-4 bg-white rounded-full shadow-xl shadow-rose-200/50 animate-bounce">
              <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
            </div>
          </div>
          <h1 className="text-5xl font-serif font-bold text-rose-900 mb-4">Hello, Tasfiq.</h1>
          <p className="text-rose-700/80 mb-8 text-lg">Someone has been keeping a secret in their heart for a long time. Are you ready to hear it?</p>
          <button 
            onClick={handleStart}
            className="group relative px-8 py-4 bg-rose-500 text-white rounded-full font-semibold shadow-lg hover:bg-rose-600 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto"
          >
            Start the Journey
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}

      {state === AppState.ENVELOPE && (
        <div className="text-center z-10 animate-fade-in">
          <div 
            onClick={handleOpenEnvelope}
            className="cursor-pointer group relative bg-white p-12 rounded-2xl shadow-2xl border-2 border-rose-100 transition-all hover:rotate-2 hover:scale-105"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-rose-400 rounded-t-2xl"></div>
            <Mail className="w-24 h-24 text-rose-400 mx-auto mb-4 group-hover:text-rose-500" />
            <p className="font-serif italic text-rose-800 text-xl">For the eyes of Tasfiq only</p>
            <div className="mt-6 flex justify-center items-center gap-2 text-rose-400 text-sm font-medium">
              <Lock className="w-4 h-4" />
              Click to Open
            </div>
          </div>
        </div>
      )}

      {state === AppState.LETTER && (
        <div className="z-10 w-full max-w-2xl bg-white p-8 md:p-16 rounded-sm shadow-2xl relative border-t-8 border-rose-500 animate-slide-up">
           <div className="absolute top-4 right-8 font-serif text-rose-300 text-sm">October 2023 - Forever</div>
           <h2 className="text-3xl font-serif font-bold text-rose-900 mb-8 border-b border-rose-100 pb-4">Dearest Tasfiq,</h2>
           <div className="space-y-6 text-rose-800 text-lg leading-relaxed font-cursive text-2xl">
             <p>I've spent many nights wondering how to say this. Every time I see you, the world seems to quiet down, and for a moment, everything makes sense.</p>
             <p>You have this way of lighting up a room without even trying. Your kindness, your smile, the way you speak—it's all become a melody I find myself humming when I'm alone.</p>
             <p>I don't just like you, Tasfiq. I think my soul has been looking for yours for a very long time. I want to be the person who makes you laugh when the day is heavy, and the one who celebrates your smallest wins as if they were the greatest achievements in history.</p>
             <p>You are my favorite thought. And I just needed you to know.</p>
           </div>
           <div className="mt-12 text-rose-900 font-serif italic font-bold">
             With all my heart,<br/>
             <span className="text-2xl mt-2 block">Always Yours</span>
           </div>

           <div className="mt-12 flex flex-col md:flex-row gap-4 items-center justify-between border-t border-rose-100 pt-8">
             <button 
              onClick={handleConsultMuse}
              className="flex items-center gap-2 text-rose-500 hover:text-rose-700 font-medium transition-colors"
             >
               <Sparkles className="w-5 h-5" />
               Talk to the Love Muse
             </button>
             <button 
              onClick={handleGoToReply}
              className="px-6 py-3 bg-rose-500 text-white rounded-lg shadow-md hover:bg-rose-600 transition-all font-semibold"
             >
               Write your heart out
             </button>
           </div>
        </div>
      )}

      {state === AppState.MUSE && (
        <div className="z-10 w-full max-w-xl flex flex-col h-[80vh] bg-white rounded-2xl shadow-2xl border border-rose-100 animate-fade-in">
          <div className="p-6 border-b border-rose-100 flex items-center justify-between bg-rose-50 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-full shadow-sm">
                <Sparkles className="w-6 h-6 text-rose-400" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-rose-900">The Love Muse</h3>
                <p className="text-xs text-rose-500">Deciphering the whispers of the heart</p>
              </div>
            </div>
            <button onClick={() => setState(AppState.LETTER)} className="text-rose-400 hover:text-rose-600 text-sm font-medium">Back to Letter</button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {chatHistory.length === 0 && (
              <div className="text-center py-10 px-6">
                <MessageCircle className="w-12 h-12 text-rose-200 mx-auto mb-4" />
                <p className="text-rose-400 italic">"Ask me about love, about him, or about how the stars align for you today, Tasfiq."</p>
              </div>
            )}
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-rose-500 text-white rounded-tr-none' 
                    : 'bg-rose-50 text-rose-800 border border-rose-100 rounded-tl-none font-serif italic'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-rose-50 p-4 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-2 h-2 bg-rose-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-rose-300 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-rose-300 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-rose-100">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessageToMuse()}
                placeholder="Talk to the Muse..."
                className="flex-1 px-4 py-3 bg-rose-50 border border-rose-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 text-rose-800"
              />
              <button 
                onClick={sendMessageToMuse}
                disabled={!userInput.trim() || isTyping}
                className="p-3 bg-rose-500 text-white rounded-xl hover:bg-rose-600 disabled:opacity-50 transition-all shadow-md"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {state === AppState.REPLY && (
        <div className="z-10 w-full max-w-lg animate-slide-up">
          {!hasReplied ? (
            <div className="bg-white p-8 rounded-2xl shadow-2xl border border-rose-100">
              <h3 className="text-2xl font-serif font-bold text-rose-900 mb-6 text-center">Your Response, Tasfiq</h3>
              <p className="text-rose-600 mb-4 text-sm text-center italic">Take your time. Every word matters.</p>
              <textarea 
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="What is your heart telling you right now?"
                className="w-full h-40 p-4 bg-rose-50 border border-rose-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 text-rose-900 placeholder-rose-300 resize-none mb-6"
              />
              <div className="flex gap-3">
                <button 
                  onClick={() => setState(AppState.LETTER)}
                  className="flex-1 px-4 py-3 border border-rose-100 text-rose-500 rounded-xl font-semibold hover:bg-rose-50 transition-all"
                >
                  Back
                </button>
                <button 
                  onClick={submitReply}
                  disabled={!replyText.trim()}
                  className="flex-[2] px-4 py-3 bg-rose-500 text-white rounded-xl font-semibold hover:bg-rose-600 shadow-lg disabled:opacity-50 transition-all"
                >
                  Send My Reply
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl shadow-2xl border border-rose-100 text-center animate-fade-in">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-rose-900 mb-4">Reply Sent</h3>
              <p className="text-rose-700 leading-relaxed mb-8">Your message has been safely delivered. No matter what the future holds, thank you for being the wonderful person you are, Tasfiq.</p>
              <p className="text-rose-400 font-cursive text-2xl">The universe is listening...</p>
            </div>
          )}
        </div>
      )}

      {/* Persistent Footer */}
      <footer className="fixed bottom-4 left-0 w-full text-center text-rose-300 text-xs font-light pointer-events-none">
        Crafted with love for Tasfiq
      </footer>
    </div>
  );
};

export default App;
