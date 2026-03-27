'use client';

import { useAccountBalance } from '@/hooks';

export function AccountInfo() {
  const { address, isConnected, balance, symbol, isLoading } = useAccountBalance();

  if (!isConnected) {
    return (
      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
        <p className="text-slate-400">Silakan hubungkan wallet Anda untuk melihat informasi akun.</p>
      </div>
    );
  }

  return (
    <div className="bg-linear-to-br from-slate-800/50 to-purple-900/20 border border-slate-700 rounded-lg p-6">
      <div className="space-y-4">
        <div>
          <p className="text-sm text-slate-400 mb-1">Alamat Wallet</p>
          <p className="text-lg font-mono text-white break-all">{address}</p>
        </div>

        <div className="pt-4 border-t border-slate-700">
          <p className="text-sm text-slate-400 mb-1">Saldo</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-400">
              {isLoading ? '...' : balance}
            </p>
            <p className="text-lg text-slate-300">{symbol}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
