'use client';

import Link from 'next/link';
import { WalletConnect } from '@/components/WalletConnect';
import { AccountInfo } from '@/components/AccountInfo';
import { NetworkSwitcher } from '@/components/NetworkSwitcher';

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="border-b border-slate-700 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">Web3 DApp</h1>
          <WalletConnect />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">
            Selamat Datang di Web3 DApp
          </h2>
          <p className="text-xl text-slate-300">
            Dibangun dengan Next.js, Tailwind CSS, Wagmi, dan Viem
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition">
            <h3 className="text-xl font-semibold text-white mb-2">TypeScript</h3>
            <p className="text-slate-300">
              Frontend yang fully typed dengan TypeScript untuk pengalaman development lebih baik
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition">
            <h3 className="text-xl font-semibold text-white mb-2">Wagmi Hooks</h3>
            <p className="text-slate-300">
              Koneksi wallet dan interaksi blockchain yang mudah dengan React hooks
            </p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition">
            <h3 className="text-xl font-semibold text-white mb-2">Viem Integration</h3>
            <p className="text-slate-300">
              Operasi blockchain level-rendah type-safe dengan library Viem
            </p>
          </div>
        </div>

        {/* Account and Network Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <AccountInfo />
          <NetworkSwitcher />
        </div>

        {/* Getting Started */}
        <div className="mt-12 bg-slate-800/50 border border-slate-700 rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-white mb-4">Panduan Memulai</h3>
          <ul className="space-y-3 text-slate-300">
            <li>✓ Hubungkan wallet Anda menggunakan tombol di header</li>
            <li>✓ Lihat informasi akun dan saldo wallet Anda</li>
            <li>✓ Ganti jaringan blockchain sesuai kebutuhan</li>
            <li>✓ Bangun komponen Anda di folder <code className="bg-slate-900 px-2 py-1 rounded">components/</code></li>
            <li>✓ Tambahkan smart contract interactions dengan Viem dan Wagmi</li>
            <li>✓ Style semua dengan Tailwind CSS</li>
          </ul>

          <div className="mt-6 pt-6 border-t border-slate-700">
            <Link
              href="/advanced"
              className="inline-block px-6 py-3 bg-linear-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-600 transition"
            >
              Jelajahi Fitur Lanjutan →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
