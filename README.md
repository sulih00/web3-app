# Web3 DApp

Aplikasi Web3 (dApps) modern yang dibangun dengan Next.js, TypeScript, Tailwind CSS, Wagmi, dan Viem. Project ini menyediakan foundation yang solid untuk membangun aplikasi blockchain yang type-safe dan user-friendly.

## 🚀 Fitur Utama

- ✅ **Wallet Connection** - Koneksi dompet mudah dengan Wagmi ke berbagai blockchain
- ✅ **Multi-Chain Support** - Dukungan untuk Ethereum Mainnet dan Sepolia testnet
- ✅ **Account Information** - Tampilkan informasi akun dan saldo wallet secara real-time
- ✅ **Network Switcher** - Ganti jaringan blockchain dengan satu klik
- ✅ **Smart Contract Reader** - Baca data dari smart contract (contoh: ERC20 tokens)
- ✅ **TypeScript** - Type-safe development untuk kualitas kode lebih baik
- ✅ **Tailwind CSS** - Responsive design dengan utility-first CSS
- ✅ **React Query Integration** - State management yang efisien untuk data server

## 📚 Tech Stack

| Komponen | Teknologi |
|----------|-----------|
| **Framework** | Next.js 16+ (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 |
| **Web3 Hooks** | Wagmi 3.5+ |
| **Blockchain Operations** | Viem 2.47+ |
| **State Management** | React Query 5 |
| **Linting** | ESLint 9 |

## 📁 Struktur Project

```
web3-app/
├── app/
│   ├── page.tsx              # Halaman utama
│   ├── layout.tsx            # Root layout dengan Web3Provider
│   ├── providers.tsx         # Konfigurasi WagmiProvider & QueryClientProvider
│   ├── globals.css           # Global styles
│   └── advanced/
│       └── page.tsx          # Halaman fitur lanjutan
├── components/
│   ├── WalletConnect.tsx     # Komponen koneksi wallet
│   ├── AccountInfo.tsx       # Tampilkan informasi akun & saldo
│   ├── NetworkSwitcher.tsx   # Komponen untuk ganti jaringan
│   └── ContractReader.tsx    # Pembaca smart contract
├── hooks/
│   ├── useAccountBalance.ts  # Hook untuk membaca saldo akun
│   ├── useNetworkInfo.ts     # Hook untuk informasi jaringan
│   └── index.ts              # Export semua hooks
├── lib/
│   └── wagmi.ts              # Konfigurasi Wagmi dan chains
├── public/                   # Asset statis
└── package.json

```

## 🏃 Memulai

### Prerequisites

- Node.js 18.17+ 
- npm atau yarn

### Installation

```bash
cd web3-app
npm install
```

### Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda untuk melihat aplikasi.

### Production Build

```bash
npm run build
npm start
```

## 📖 Panduan Penggunaan

### 1. Koneksi Wallet

Klik tombol "Connect Wallet" di header untuk menghubungkan dompet Anda:

```typescript
// Menggunakan hook useAccount dari Wagmi
import { useAccount } from 'wagmi';

export function MyComponent() {
  const { address, isConnected } = useAccount();
  
  return isConnected ? (
    <p>Connected: {address}</p>
  ) : (
    <p>Please connect wallet</p>
  );
}
```

### 2. Baca Saldo Akun

Gunakan hook custom `useAccountBalance`:

```typescript
import { useAccountBalance } from '@/hooks';

export function BalanceComponent() {
  const { balance, symbol, isLoading } = useAccountBalance();
  
  return (
    <div>
      <p>Balance: {balance} {symbol}</p>
    </div>
  );
}
```

### 3. Informasi Jaringan

Dapatkan informasi jaringan saat ini:

```typescript
import { useNetworkInfo } from '@/hooks';

export function NetworkComponent() {
  const { currentChain, supportedChains, switchChain } = useNetworkInfo();
  
  return (
    <div>
      <p>Current Network: {currentChain?.name}</p>
    </div>
  );
}
```

### 4. Membaca Smart Contract

Contoh membaca data dari smart contract ERC20:

```typescript
import { useReadContract } from 'wagmi';
import { parseAbi } from 'viem';

const ERC20_ABI = parseAbi([
  'function balanceOf(address account) public view returns (uint256)',
]);

export function TokenBalance() {
  const { data: balance } = useReadContract({
    address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', // USDC address
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: ['0x...'], // user address
  });
  
  return <p>Token Balance: {balance?.toString()}</p>;
}
```

## 🛠️ Available Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Jalankan development server |
| `npm run build` | Build untuk production |
| `npm run start` | Jalankan production server |
| `npm run lint` | Jalankan ESLint |

## 📚 Dokumentasi Penting

### Wagmi Documentation
- [Wagmi Official Docs](https://wagmi.sh/)
- [Wagmi Hooks Reference](https://wagmi.sh/react/api/hooks)

### Viem Documentation
- [Viem Official Docs](https://viem.sh/)
- [Viem Contract Methods](https://viem.sh/docs/contract/getContract)

### Next.js App Router
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

## 🔗 Chains yang Didukung

Saat ini, dApp mendukung:

1. **Ethereum Mainnet**
   - Chain ID: 1
   - RPC: https://eth.rpcendpoint.io

2. **Sepolia Testnet**
   - Chain ID: 11155111
   - Faucet: https://sepoliafaucet.com

Untuk menambah chain baru, edit file `lib/wagmi.ts`:

```typescript
import { arbitrum, polygon } from 'wagmi/chains';

export const wagmiConfig = createConfig({
  chains: [mainnet, sepolia, arbitrum, polygon],
  // ... rest of config
});
```

## 🚀 Tips Pengembangan

### Custom Hooks

Buat custom hooks di folder `hooks/` untuk reusable Web3 logic:

```typescript
// hooks/useTokenTransfer.ts
import { useWriteContract } from 'wagmi';

export function useTokenTransfer() {
  const { writeContract, isPending } = useWriteContract();
  
  return { writeContract, isPending };
}
```

### Type Safety

Manfaatkan TypeScript untuk type-safe contracts:

```typescript
import { Contract, getContract } from 'viem';
import { usePublicClient } from 'wagmi';

const publicClient = usePublicClient();
const contract = getContract({
  address: '0x...',
  abi: MY_ABI,
  client: publicClient,
});
```

### Performance

Gunakan React Query untuk caching dan refetching:

```typescript
const { data, isLoading } = useReadContract({
  address: '0x...',
  abi: ABI,
  functionName: 'balanceOf',
  query: {
    refetchInterval: 10000, // Refetch every 10s
    staleTime: 5000,
  },
});
```

## 📄 License

MIT License - lihat file LICENSE untuk detail

## 🤝 Contributing

Kontribusi sangat diterima! Silakan buat pull request atau buka issue untuk suggestions dan bug reports.

## 📞 Support

Jika ada pertanyaan atau ingin diskusi, silakan buat issue atau hubungi melalui:
- GitHub Issues
- Website: [yourwebsite.com]
- Email: [your-email@example.com]

---

**Happy Coding!** 🎉
});
```

## Next Steps

1. Connect your wallet using the button in the header
2. Add smart contract ABIs to the project
3. Build contract interaction components using Wagmi and Viem
4. Deploy to Vercel or your preferred hosting

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Wagmi Documentation](https://wagmi.sh)
- [Viem Documentation](https://viem.sh)
- [Tailwind CSS](https://tailwindcss.com)
