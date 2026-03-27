import { useAccount, useBalance } from 'wagmi';
import { formatEther } from 'viem';

export function useAccountBalance() {
  const { address, isConnected } = useAccount();
  const { data: balanceData, isLoading } = useBalance({
    address: address,
    query: {
      enabled: !!address,
    },
  });

  const balance = balanceData ? formatEther(balanceData.value) : '0';
  const symbol = balanceData?.symbol || 'ETH';

  return {
    address,
    isConnected,
    balance,
    symbol,
    isLoading,
    raw: balanceData,
  };
}
