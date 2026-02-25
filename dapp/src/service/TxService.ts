import { initKit, StellarWalletsKit } from "../components/stellar-wallets-kit";

export async function signAssembledTransaction(assembledTx: any): Promise<string> {
  const sim = await assembledTx.simulate();

  if (assembledTx.prepare) {
    await assembledTx.prepare(sim);
  }

  const preparedXdr = assembledTx.toXDR();

  // Ensure the kit is initialized before signing
  initKit();

  // Sign the transaction using the static API (JSR v2)
  const { signedTxXdr } = await StellarWalletsKit.signTransaction(preparedXdr);

  return signedTxXdr;
}
