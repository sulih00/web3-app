'use client';

import Link from 'next/link';
import { ContractReader } from '@/components/ContractReader';

export default function Advanced() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="border-b border-slate-700 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-white hover:text-purple-400 transition">
            Web3 DApp
          </Link>
          <Link href="/" className="text-slate-300 hover:text-white transition">
            ← Kembali ke Beranda
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-white mb-4">Fitur Lanjutan</h2>
          <p className="text-xl text-slate-300">
            Jelajahi fitur-fitur Web3 yang lebih kompleks
          </p>
        </div>

        <div className="space-y-8">
          <ContractReader />
        </div>
      </main>
    </div>
  );
}
