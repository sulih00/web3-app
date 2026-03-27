# 📚 Quick Reference Guide

## Imports Umum

```typescript
// Wagmi Hooks
import { useAccount, useBalance, useChainId } from 'wagmi';
import { useConnect, useDisconnect } from 'wagmi';
import { useReadContract, useWriteContract } from 'wagmi';
import { useWaitForTransactionReceipt } from 'wagmi';

// Viem
import { parseAbi, parseEther, formatEther } from 'viem';
import { mainnet, sepolia } from 'wagmi/chains';

// Next.js
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

// React
import { useState, useEffect, useCallback, useMemo } from 'react';

// Tailwind
className="..."
```

## Components Examples

### Wallet Connect Button

```typescript
'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors';

export function WalletButton() {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  return isConnected ? (
    <div>
      <span>{address?.slice(0, 6)}...{address?.slice(-4)}</span>
      <button onClick={() => disconnect()}>Disconnect</button>
    </div>
  ) : (
    <button onClick={() => connect({ connector: injected() })}>
      Connect
    </button>
  );
}
```

### Read Balance

```typescript
'use client';

import { useBalance } from 'wagmi';
import { formatEther } from 'viem';

export function Balance() {
  const { data } = useBalance();

  return <p>{formatEther(data?.value || 0n)} {data?.symbol}</p>;
}
```

### Read Contract Function

```typescript
'use client';

import { useReadContract } from 'wagmi';
import { parseAbi } from 'viem';

const ABI = parseAbi([
  'function name() view returns (string)',
  'function totalSupply() view returns (uint256)',
]);

export function ContractData() {
  const { data: name } = useReadContract({
    address: '0x...',
    abi: ABI,
    functionName: 'name',
  });

  const { data: supply } = useReadContract({
    address: '0x...',
    abi: ABI,
    functionName: 'totalSupply',
  });

  return (
    <div>
      <p>Name: {name}</p>
      <p>Supply: {supply?.toString()}</p>
    </div>
  );
}
```

### Write to Contract

```typescript
'use client';

import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseAbi, parseEther } from 'viem';

const ABI = parseAbi([
  'function transfer(address to, uint256 amount) returns (bool)',
]);

export function TransferForm() {
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');

  const { writeContract, data: hash } = useWriteContract();
  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash });

  const handleTransfer = () => {
    writeContract({
      address: '0x...',
      abi: ABI,
      functionName: 'transfer',
      args: [to as `0x${string}`, parseEther(amount)],
    });
  };

  return (
    <div>
      <input
        value={to}
        onChange={(e) => setTo(e.target.value)}
        placeholder="0x..."
      />
      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Amount"
      />
      <button onClick={handleTransfer} disabled={isLoading}>
        {isLoading ? 'Sending...' : 'Send'}
      </button>
      {isSuccess && <p>✓ Transaction confirmed!</p>}
    </div>
  );
}
```

## Hooks Examples

### Custom Hook - Get User Balance

```typescript
// hooks/useUserBalance.ts
import { useAccount, useBalance } from 'wagmi';
import { formatEther } from 'viem';

export function useUserBalance() {
  const { address } = useAccount();
  const { data, isLoading } = useBalance({ address });

  return {
    balance: data ? formatEther(data.value) : '0',
    symbol: data?.symbol || 'ETH',
    isLoading,
  };
}

// Usage
import { useUserBalance } from '@/hooks';

const { balance, symbol, isLoading } = useUserBalance();
```

### Custom Hook - Contract Reader

```typescript
// hooks/useTokenInfo.ts
import { useReadContract } from 'wagmi';
import { parseAbi } from 'viem';

const TOKEN_ABI = parseAbi([
  'function name() view returns (string)',
  'function decimals() view returns (uint8)',
  'function totalSupply() view returns (uint256)',
]);

export function useTokenInfo(tokenAddress: `0x${string}`) {
  const { data: name } = useReadContract({
    address: tokenAddress,
    abi: TOKEN_ABI,
    functionName: 'name',
  });

  const { data: decimals } = useReadContract({
    address: tokenAddress,
    abi: TOKEN_ABI,
    functionName: 'decimals',
  });

  const { data: totalSupply } = useReadContract({
    address: tokenAddress,
    abi: TOKEN_ABI,
    functionName: 'totalSupply',
  });

  return { name, decimals, totalSupply };
}
```

## Utility Functions

### Validate Address

```typescript
export function isValidAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

// Usage
if (!isValidAddress(userInput)) {
  console.error('Invalid address');
}
```

### Format ETH Amount

```typescript
import { formatEther, parseEther } from 'viem';

// Convert Wei to ETH
const ethAmount = formatEther(1000000000000000000n); // "1"

// Convert ETH to Wei
const weiAmount = parseEther('1.5'); // "1500000000000000000n"
```

### Currency Formatter

```typescript
export function formatCurrency(
  amount: number,
  decimals = 2,
  currency = 'USD'
): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

// Usage
formatCurrency(1234.56, 2, 'USD'); // "$1,234.56"
```

## Styling Patterns

### Card Component

```typescript
export function Card({ title, children }: CardProps) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 hover:border-purple-500 transition">
      {title && <h3 className="text-white font-semibold mb-4">{title}</h3>}
      {children}
    </div>
  );
}
```

### Button Variants

```typescript
// Primary Button
className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"

// Secondary Button
className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 transition"

// Gradient Button
className="px-4 py-2 bg-linear-to-r from-blue-500 to-purple-500 text-white rounded-lg"

// Disabled State
className="opacity-50 cursor-not-allowed"
```

## Common Tasks

### Check if Wallet Connected

```typescript
import { useAccount } from 'wagmi';

const { isConnected } = useAccount();

if (!isConnected) {
  return <p>Please connect wallet</p>;
}
```

### Switch Network

```typescript
import { useSwitchChain } from 'wagmi';
import { sepolia } from 'wagmi/chains';

const { switchChain } = useSwitchChain();

<button onClick={() => switchChain({ chainId: sepolia.id })}>
  Switch to Sepolia
</button>
```

### Wait for Transaction

```typescript
import { useWaitForTransactionReceipt } from 'wagmi';

const { isLoading, isSuccess, isError } = useWaitForTransactionReceipt({
  hash: transactionHash,
  confirmations: 1,
});
```

### Handle Contract Errors

```typescript
const { data, error, isLoading } = useReadContract({
  address: '0x...',
  abi: ABI,
  functionName: 'someFunction',
});

if (error) {
  console.error('Contract error:', error.message);
}
```

## Debugging Commands

```typescript
// Log account info
import { getAccount } from 'wagmi/actions';
const account = await getAccount(wagmiConfig);
console.log(account);

// Check network
import { getNetwork } from 'wagmi/actions';
const network = await getNetwork();
console.log(network.chain?.name);

// Simulate transaction
import { simulateContract } from 'viem/actions';
const result = await publicClient.simulateContract({...});
```

## Resources

- [Wagmi Hooks API](https://wagmi.sh/react/api/hooks)
- [Viem Documentation](https://viem.sh/)
- [Tailwind CSS Utilities](https://tailwindcss.com/docs)
- [Ethereum Concepts](https://ethereum.org/developers)

---

Last updated: 2024
