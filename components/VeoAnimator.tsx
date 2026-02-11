
import React, { useState, useRef } from 'react';
import { GeminiService } from '../services/geminiService';
import { GenerationState, GeneratedVideo } from '../types';
import ApiKeyChecker from './ApiKeyChecker';

const VeoAnimator: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('Cinematic camera panning, dramatic lighting, high quality');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [state, setState] = useState<GenerationState>({
    loading: false,
    error: null,
    statusMessage: ''
  });
  const [video, setVideo] = useState<GeneratedVideo | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    }
  };

  const generate = async () => {
    if (!preview && !prompt) return;
    
    setState({ loading: true, error: null, statusMessage: 'Preparing assets...' });
    try {
      let imageBytes = '';
      if (preview) {
        imageBytes = preview.split(',')[1];
      }

      const videoUrl = await GeminiService.generateVideo(
        prompt, 
        imageBytes, 
        aspectRatio,
        (msg) => setState(prev => ({ ...prev, statusMessage: msg }))
      );

      setVideo({
        url: videoUrl,
        prompt: prompt,
        timestamp: Date.now()
      });
      setState({ loading: false, error: null, statusMessage: '' });
    } catch (err: any) {
      console.error(err);
      setState({ 
        loading: false, 
        error: err.message || "Something went wrong during video synthesis.", 
        statusMessage: '' 
      });
    }
  };

  return (
    <ApiKeyChecker>
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Reference Image (Optional)</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative group border-2 border-dashed border-gray-700 hover:border-blue-500 rounded-xl p-4 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[160px] bg-gray-800/20"
              >
                {preview ? (
                  <img src={preview} alt="Upload preview" className="max-h-32 rounded-lg" />
                ) : (
                  <>
                    <svg className="w-8 h-8 text-gray-500 group-hover:text-blue-500 mb-2 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm text-gray-500 group-hover:text-gray-300">Click to upload photo</span>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept="image/*" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Motion Description</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe how the image should animate..."
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none h-24"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-400 mb-2">Aspect Ratio</label>
                <div className="flex bg-gray-800 rounded-lg p-1">
                  <button
                    onClick={() => setAspectRatio('16:9')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${aspectRatio === '16:9' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
                  >
                    16:9
                  </button>
                  <button
                    onClick={() => setAspectRatio('9:16')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${aspectRatio === '9:16' ? 'bg-blue-600 text-white shadow' : 'text-gray-400 hover:text-gray-200'}`}
                  >
                    9:16
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={generate}
              disabled={state.loading || (!preview && !prompt)}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-900/20"
            >
              {state.loading ? 'Processing...' : 'Generate Veo Motion'}
            </button>
          </div>

          {/* Result Area */}
          <div className="flex flex-col items-center justify-center bg-black/40 rounded-2xl border border-gray-800 min-h-[400px] relative overflow-hidden">
            {state.loading ? (
              <div className="text-center z-10 px-6">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <h3 className="text-xl font-semibold text-white mb-2">{state.statusMessage}</h3>
                <p className="text-gray-400 text-sm animate-pulse">This may take up to 2 minutes. Please don't close this tab.</p>
              </div>
            ) : video ? (
              <div className="w-full h-full p-4">
                <video 
                  src={video.url} 
                  controls 
                  autoPlay 
                  loop 
                  className={`w-full max-h-[500px] object-contain rounded-lg shadow-2xl ${aspectRatio === '9:16' ? 'mx-auto' : ''}`}
                />
                <div className="mt-4 flex justify-between items-center text-sm text-gray-400 px-2">
                  <span>Generated just now</span>
                  <a href={video.url} download="veo-animation.mp4" className="text-blue-400 hover:underline">Download Video</a>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-600 p-8">
                <svg className="w-20 h-20 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <p className="text-lg">Your cinematic motion will appear here</p>
              </div>
            )}
            
            {state.error && (
              <div className="absolute bottom-4 left-4 right-4 bg-red-500/10 border border-red-500/50 p-4 rounded-xl text-red-400 text-sm">
                <strong>Error:</strong> {state.error}
              </div>
            )}
          </div>
        </div>
      </div>
    </ApiKeyChecker>
  );
};

export default VeoAnimator;
