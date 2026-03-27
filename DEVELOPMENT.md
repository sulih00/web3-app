# 🚀 Web3 DApp Development Guide

## Arsitektur Project

Proyek ini mengikuti struktur Next.js App Router dengan separasi concern yang jelas:

```
web3-app/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout dengan Web3Provider
│   ├── page.tsx            # Halaman utama
│   ├── advanced/           # Halaman features lanjutan
│   └── providers.tsx       # Wrapper untuk providers
├── components/             # Reusable React components
│   ├── WalletConnect.tsx   # Wallet connection UI
│   ├── AccountInfo.tsx     # Account information display
│   ├── NetworkSwitcher.tsx # Network selection
│   └── ContractReader.tsx  # Contract data reader
├── hooks/                  # Custom React hooks
│   ├── useAccountBalance.ts
│   ├── useNetworkInfo.ts
│   └── index.ts
├── lib/                    # Utility functions & configurations
│   └── wagmi.ts           # Wagmi & Viem setup
└── types/                 # TypeScript type definitions
```

## Development Workflow

### 1. Setup Environment

```bash
# Clone atau setup project
cd web3-app

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
```

### 2. Start Development

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 3. Development dengan Hot Reload

- Perubahan di file `.tsx` akan automatically reload
- Perubahan di Tailwind CSS classes terupdate langsung
- State management dengan React Query untuk caching

## Membuat Komponen Web3

### Template Komponen

```typescript
'use client';

import { useAccount } from 'wagmi';
import { useAccountBalance } from '@/hooks';

interface MyComponentProps {
  title?: string;
}

export function MyComponent({ title = 'Default' }: MyComponentProps) {
  const { address, isConnected } = useAccount();
  const { balance } = useAccountBalance();

  if (!isConnected) {
    return <p>Please connect wallet first</p>;
  }

  return (
    <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
      <h3 className="text-white font-semibold mb-4">{title}</h3>
      <p className="text-slate-300">Address: {address}</p>
      <p className="text-slate-300">Balance: {balance}</p>
    </div>
  );
}
```

### Styling Guidelines

Gunakan Tailwind CSS utility classes dengan konsistensi:

```typescript
// ✅ Good
className="bg-slate-800 text-white rounded-lg p-6 hover:bg-slate-700 transition"

// ❌ Avoid inline styles atau CSS-in-JS
style={{ backgroundColor: '#1e293b' }}
```

### Color Palette

- **Primary**: Blue-500/600
- **Secondary**: Purple-400/500
- **Background**: Slate-900/950
- **Card**: Slate-800/50
- **Border**: Slate-700
- **Success**: Green-500
- **Error**: Red-500
- **Warning**: Yellow-500

## Custom Hooks

### useAccountBalance

Membaca saldo akun yang terhubung:

```typescript
import { useAccountBalance } from '@/hooks';

const { address, balance, symbol, isLoading } = useAccountBalance();
```

### useNetworkInfo

Mendapatkan informasi jaringan saat ini:

```typescript
import { useNetworkInfo } from '@/hooks';

const { chainId, currentChain, switchChain } = useNetworkInfo();
```

### Membuat Custom Hook

```typescript
// hooks/useContractData.ts
import { useReadContract } from 'wagmi';
import { parseAbi } from 'viem';

const CONTRACT_ABI = parseAbi([
  'function getData() public view returns (string)',
]);

export function useContractData(contractAddress: `0x${string}`) {
  const { data, isLoading, error } = useReadContract({
    address: contractAddress,
    abi: CONTRACT_ABI,
    functionName: 'getData',
  });

  return { data, isLoading, error };
}
```

## Smart Contract Interactions

### Read Contract Data

```typescript
import { useReadContract } from 'wagmi';
import { parseAbi } from 'viem';

const { data: balance } = useReadContract({
  address: '0x...',
  abi: parseAbi(['function balanceOf(address) view returns (uint256)']),
  functionName: 'balanceOf',
  args: ['0x...'],
  query: { enabled: !!address },
});
```

### Write to Contract

```typescript
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';

export function TransferToken() {
  const { writeContract, data: hash } = useWriteContract();
  const { isLoading: isConfirming } = useWaitForTransactionReceipt({ hash });

  return (
    <button
      onClick={() => {
        writeContract({
          address: '0x...',
          abi: ERC20_ABI,
          functionName: 'transfer',
          args: ['0x...', BigInt(1000000000000000000)],
        });
      }}
      disabled={isConfirming}
    >
      {isConfirming ? 'Confirming...' : 'Transfer'}
    </button>
  );
}
```

## Testing & Debugging

### Browser DevTools

- Buka DevTools dengan F12
- Console tab untuk JavaScript errors
- Network tab untuk RPC calls
- Application tab untuk localStorage (user preferences)

### Wagmi DevTools

Tambahkan devtools untuk debugging Wagmi:

```typescript
import { WagmiDevtools } from '@wagmi/devtools';

<WagmiDevtools />
```

## Performance Tips

1. **Memoization**: Gunakan `useMemo` dan `useCallback` untuk expensive operations
2. **Code Splitting**: Next.js otomatis split code per route
3. **Image Optimization**: Gunakan `<Image>` component dari Next.js
4. **Query Caching**: React Query menangani caching secara otomatis

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow prompts untuk deploy otomatis.

### Docker

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Environment Variables (Production)

Set di platform hosting:
- `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- `NEXT_PUBLIC_ETHEREUM_RPC_URL` (jika custom RPC)

## Security Best Practices

1. ✅ **Never expose private keys** - gunakan ENV variables
2. ✅ **Validate user inputs** - prevent injection attacks
3. ✅ **Use HTTPS** - selalu di production
4. ✅ **Review contracts** - sebelum interaction
5. ✅ **Limit permissions** - wallet approve hanya yang diperlukan
6. ✅ **Use testnet** - untuk development dan testing

## Troubleshooting

### Masalah Koneksi Wallet

```typescript
// Reset Wagmi config jika ada issues
import { reconnect } from 'wagmi/actions';
reconnect();
```

### Gas Estimation

```typescript
import { estimateGas } from 'viem/actions';

const gas = await publicClient.estimateGas({
  account: address,
  to: '0x...',
  value: parseEther('1'),
});
```

### Transaction Monitoring

```typescript
const { data: hash } = useWriteContract();
const { isLoading, isSuccess } = useWaitForTransactionReceipt({
  hash,
  confirmations: 1,
});

// onSuccess callback
useEffect(() => {
  if (isSuccess) {
    console.log('Transaction confirmed!');
  }
}, [isSuccess]);
```

## Resources

- [Wagmi Documentation](https://wagmi.sh/)
- [Viem Guide](https://viem.sh/)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Tailwind CSS](https://tailwindcss.com/)
- [Ethereum Documentation](https://ethereum.org/developers)

## Next Steps

1. **Add Authentication**: Implementasi signature verification untuk user auth
2. **Smart Contract Deployment**: Deploy contract Anda sendiri
3. **Database Integration**: Add backend untuk persistent user data
4. **Notification System**: Real-time transaction updates
5. **Analytics**: Track user interactions
6. **Multi-language**: Internationalization (i18n) support

---

Happy coding! 🎉
