
import React, { useState, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';
import { GenerationState, GeneratedImage } from '../types';

const CelestialImageCreator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('A hyper-realistic, cinematic wide shot of planet Earth and planet Mars slowly drifting towards each other in deep space. Earth\'s blue oceans and white clouds contrast with Mars\' dusty red surface. Soft cosmic lighting, distant stars, nebula background, 8k resolution, highly detailed.');
  const [state, setState] = useState<GenerationState>({
    loading: false,
    error: null,
    statusMessage: ''
  });
  const [image, setImage] = useState<GeneratedImage | null>(null);

  const generate = async () => {
    setState({ loading: true, error: null, statusMessage: 'Synthesizing cosmic data...' });
    try {
      const url = await GeminiService.generateImage(prompt);
      setImage({
        url,
        prompt,
        timestamp: Date.now()
      });
      setState({ loading: false, error: null, statusMessage: '' });
    } catch (err: any) {
      setState({ loading: false, error: err.message, statusMessage: '' });
    }
  };

  // Auto-generate on mount for the specific "Earth meeting Mars" request
  useEffect(() => {
    generate();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6">
        <div className="relative group">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-gray-900/50 border border-gray-800 rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none h-32 text-lg font-light leading-relaxed"
            placeholder="Describe your celestial vision..."
          />
          <button
            onClick={generate}
            disabled={state.loading || !prompt}
            className="absolute bottom-4 right-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-semibold transition-all shadow-lg"
          >
            {state.loading ? 'Capturing...' : 'Generate Vision'}
          </button>
        </div>

        <div className="min-h-[400px] flex items-center justify-center rounded-3xl bg-black/50 border border-gray-800 overflow-hidden relative group">
          {state.loading ? (
            <div className="text-center space-y-4">
              <div className="w-12 h-12 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-gray-400 font-medium tracking-wide">Synthesizing Galaxy...</p>
            </div>
          ) : image ? (
            <>
              <img 
                src={image.url} 
                alt="Celestial result" 
                className="w-full h-full object-cover rounded-3xl transition-transform duration-1000 group-hover:scale-105" 
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-sm text-gray-300 line-clamp-2 italic">"{image.prompt}"</p>
                <div className="mt-4 flex gap-4">
                  <a href={image.url} download="celestial-vision.png" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium backdrop-blur-md transition-all">Download PNG</a>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-600">
              <p>Your creation will appear here</p>
            </div>
          )}

          {state.error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-20 p-8">
              <div className="text-center">
                <p className="text-red-400 mb-4">{state.error}</p>
                <button onClick={generate} className="text-blue-400 hover:underline">Retry Generation</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CelestialImageCreator;
