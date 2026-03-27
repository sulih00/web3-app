'use client';

import { useNetworkInfo } from '@/hooks';

export function NetworkSwitcher() {
  const { currentChain, supportedChains, switchChain, isLoading } = useNetworkInfo();

  if (!currentChain) {
    return (
      <div className="bg-yellow-500/10 border border-yellow-600 rounded-lg p-4">
        <p className="text-sm text-yellow-300">Jaringan tidak didukung</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Pilih Jaringan</h3>

      <div className="space-y-2">
        {supportedChains.map((chain) => (
          <button
            key={chain.id}
            onClick={() => switchChain({ chainId: chain.id })}
            disabled={isLoading || chain.id === currentChain.id}
            className={`w-full px-4 py-3 rounded-lg font-medium transition flex items-center justify-between ${
              chain.id === currentChain.id
                ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 disabled:opacity-50'
            }`}
          >
            <span>{chain.name}</span>
            {chain.id === currentChain.id && <span className="text-sm">✓ Aktif</span>}
          </button>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700">
        <p className="text-xs text-slate-400">
          Chain ID: <span className="text-slate-200 font-mono">{currentChain.id}</span>
        </p>
      </div>
    </div>
  );
}
