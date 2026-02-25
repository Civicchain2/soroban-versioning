/**
 * Stellar Wallet Kit Loader
 *
 * Uses @creit.tech/stellar-wallets-kit (npm v1) which provides:
 *   - new StellarWalletsKit({ network, selectedWalletId, modules })
 *   - kit.openModal({ onWalletSelected })
 *   - kit.getAddress()
 *   - kit.signTransaction(xdr, opts)
 */

import {
  StellarWalletsKit,
  WalletNetwork,
  allowAllModules,
  FREIGHTER_ID,
} from "@creit.tech/stellar-wallets-kit";
import type { StellarWalletsKit as StellarWalletsKitType } from "@creit.tech/stellar-wallets-kit";

let kitInstance: StellarWalletsKitType | null = null;

/**
 * Get singleton kit instance (lazy-initialized)
 */
export async function getKit(): Promise<StellarWalletsKitType> {
  if (kitInstance) return kitInstance;

  const networkPassphrase =
    import.meta.env.PUBLIC_SOROBAN_NETWORK_PASSPHRASE || "";
  const network = /Test/i.test(networkPassphrase)
    ? WalletNetwork.TESTNET
    : WalletNetwork.PUBLIC;

  kitInstance = new StellarWalletsKit({
    network,
    selectedWalletId: FREIGHTER_ID,
    modules: allowAllModules(),
  });

  console.log("[WalletKit] Kit initialized for network:", network);

  return kitInstance;
}
