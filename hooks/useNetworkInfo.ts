import { useChainId, useSwitchChain } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';

const SUPPORTED_CHAINS = [mainnet, sepolia];

export function useNetworkInfo() {
  const chainId = useChainId();
  const { chains, switchChain, isPending } = useSwitchChain();

  const currentChain = SUPPORTED_CHAINS.find((c) => c.id === chainId);

  return {
    chainId,
    currentChain,
    supportedChains: SUPPORTED_CHAINS,
    switchChain,
    isLoading: isPending,
  };
}
