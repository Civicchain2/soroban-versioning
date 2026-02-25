/**
 * Stellar Wallet Kit Loader (JSR v2)
 *
 * Uses @creit-tech/stellar-wallets-kit (JSR) which provides a static API:
 *   - StellarWalletsKit.init({ modules, theme? })
 *   - StellarWalletsKit.openModal({ onWalletSelected, onClosed? })
 *   - StellarWalletsKit.getAddress()
 *   - StellarWalletsKit.signTransaction(xdr, opts?)
 *   - StellarWalletsKit.on(event, handler)
 *
 * All methods are static -- there is no kit "instance" in v2.
 */

import { StellarWalletsKit } from "@creit-tech/stellar-wallets-kit";
import { defaultModules } from "@creit-tech/stellar-wallets-kit/modules/utils";

let initialized = false;

/**
 * Ensure the kit is initialized (idempotent).
 * Call this before using any StellarWalletsKit static methods.
 */
export function initKit(): void {
  if (initialized) return;

  StellarWalletsKit.init({
    modules: defaultModules(),
  });

  initialized = true;
  console.log("[WalletKit] Kit initialized (JSR v2)");
}

/**
 * Re-export the class so consumers can call static methods directly.
 */
export { StellarWalletsKit };
