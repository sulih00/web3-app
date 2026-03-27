'use client';

import { useState } from 'react';
import { useReadContract } from 'wagmi';
import { parseAbi } from 'viem';

// ABI for ERC20 contract (read operations)
const ERC20_ABI = parseAbi([
  'function name() public view returns (string)',
  'function symbol() public view returns (string)',
  'function decimals() public view returns (uint8)',
  'function totalSupply() public view returns (uint256)',
  'function balanceOf(address account) public view returns (uint256)',
]);

// USDC contract address on Ethereum mainnet
const USDC_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48';

export function ContractReader() {
  const [contractAddress, setContractAddress] = useState<`0x${string}`>(USDC_ADDRESS);
  const [isValidAddress, setIsValidAddress] = useState(true);

  // Read contract name
  const { data: name } = useReadContract({
    address: contractAddress,
    abi: ERC20_ABI,
    functionName: 'name',
    query: {
      enabled: isValidAddress,
    },
  });

  // Read contract symbol
  const { data: symbol } = useReadContract({
    address: contractAddress,
    abi: ERC20_ABI,
    functionName: 'symbol',
    query: {
      enabled: isValidAddress,
    },
  });

  // Read decimals
  const { data: decimals } = useReadContract({
    address: contractAddress,
    abi: ERC20_ABI,
    functionName: 'decimals',
    query: {
      enabled: isValidAddress,
    },
  });

  // Read total supply
  const { data: totalSupply } = useReadContract({
    address: contractAddress,
    abi: ERC20_ABI,
    functionName: 'totalSupply',
    query: {
      enabled: isValidAddress,
    },
  });

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value as `0x${string}`;
    setContractAddress(value);
    setIsValidAddress(/^0x[a-fA-F0-9]{40}$/.test(value));
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8">
      <h3 className="text-2xl font-semibold text-white mb-6">Pembaca Smart Contract</h3>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Alamat Kontrak (ERC20)
          </label>
          <input
            type="text"
            value={contractAddress}
            onChange={handleAddressChange}
            placeholder="0x..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
          {!isValidAddress && contractAddress && (
            <p className="text-sm text-red-400 mt-1">Alamat kontrak tidak valid</p>
          )}
        </div>

        {isValidAddress && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-700">
            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-sm text-slate-400 mb-1">Nama</p>
              <p className="text-lg font-semibold text-white">
                {name || <span className="text-slate-500">Memuat...</span>}
              </p>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-sm text-slate-400 mb-1">Simbol</p>
              <p className="text-lg font-semibold text-white">
                {symbol || <span className="text-slate-500">Memuat...</span>}
              </p>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-sm text-slate-400 mb-1">Desimal</p>
              <p className="text-lg font-semibold text-white">
                {decimals !== undefined ? decimals : <span className="text-slate-500">Memuat...</span>}
              </p>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-4">
              <p className="text-sm text-slate-400 mb-1">Total Supply</p>
              <p className="text-sm font-mono text-purple-400 break-all">
                {totalSupply ? totalSupply.toString() : <span className="text-slate-500">Memuat...</span>}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
