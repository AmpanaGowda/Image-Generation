
import React, { useState } from 'react';
import CelestialImageCreator from './components/CelestialImageCreator';
import VeoAnimator from './components/VeoAnimator';
import { AppTab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.VISION);

  return (
    <div className="min-h-screen pb-20">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-gray-800 bg-black/60">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-900/40">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-none">Celestial</h1>
              <span className="text-xs font-medium text-gray-500 tracking-widest uppercase">Vision & Motion</span>
            </div>
          </div>

          <nav className="flex gap-1 p-1 bg-gray-900/80 rounded-2xl border border-gray-800">
            <button
              onClick={() => setActiveTab(AppTab.VISION)}
              className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === AppTab.VISION 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
              }`}
            >
              Vision
            </button>
            <button
              onClick={() => setActiveTab(AppTab.MOTION)}
              className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === AppTab.MOTION 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
              }`}
            >
              Motion
            </button>
          </nav>

          <div className="hidden sm:block">
            <span className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Powered by Veo 3.1
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 mt-12">
        <div className="mb-12">
          {activeTab === AppTab.VISION ? (
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                Celestial Vision
              </h2>
              <p className="text-gray-400 text-lg">
                Craft hyper-realistic cosmic masterpieces. From planets colliding to nebulae forming, witness the beauty of the universe through AI.
              </p>
            </div>
          ) : (
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
                Veo Motion
              </h2>
              <p className="text-gray-400 text-lg">
                Transform static photos into cinematic video experiences. Bring your dreams to life with the power of world-class video synthesis.
              </p>
            </div>
          )}
        </div>

        <div className="transition-all duration-500 ease-in-out">
          {activeTab === AppTab.VISION ? <CelestialImageCreator /> : <VeoAnimator />}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-24 border-t border-gray-900 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Gemini & Veo Systems Active
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Galaxy</a>
          </div>
          <p>© 2024 Celestial Visions. Built with Google Generative AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
