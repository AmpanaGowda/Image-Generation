
import React, { useState, useEffect } from 'react';

interface ApiKeyCheckerProps {
  children: React.ReactNode;
}

const ApiKeyChecker: React.FC<ApiKeyCheckerProps> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      // @ts-ignore
      const exists = await window.aistudio.hasSelectedApiKey();
      setHasKey(exists);
    };
    checkKey();
  }, []);

  const handleOpenSelectKey = async () => {
    // @ts-ignore
    await window.aistudio.openSelectKey();
    // After triggering, we assume success as per guidelines to avoid race condition
    setHasKey(true);
  };

  if (hasKey === null) return <div className="p-8 text-center text-gray-400">Loading configuration...</div>;

  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 bg-gray-900/50 border border-gray-800 rounded-2xl">
        <div className="mb-6 p-4 bg-yellow-500/10 rounded-full">
          <svg className="w-12 h-12 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">Premium Feature Access</h2>
        <p className="text-gray-400 text-center max-w-md mb-8">
          Video generation using Veo requires a specific paid API key from a Google Cloud project with billing enabled.
        </p>
        <button
          onClick={handleOpenSelectKey}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all shadow-lg shadow-blue-600/20"
        >
          Select Billing-Enabled Key
        </button>
        <a 
          href="https://ai.google.dev/gemini-api/docs/billing" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-4 text-sm text-gray-500 hover:text-gray-300 underline"
        >
          Learn about API billing requirements
        </a>
      </div>
    );
  }

  return <>{children}</>;
};

export default ApiKeyChecker;
