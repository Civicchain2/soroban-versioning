import { getKit } from "../components/stellar-wallets-kit";

export async function signAssembledTransaction(assembledTx: any): Promise<string> {
  const sim = await assembledTx.simulate();

  if (assembledTx.prepare) {
    await assembledTx.prepare(sim);
  }

  const preparedXdr = assembledTx.toXDR();

  // Get the singleton StellarWalletsKit instance
  const walletKitInstance = await getKit();

  // Sign the transaction using the kit instance
  const { signedTxXdr } = await walletKitInstance.signTransaction(preparedXdr);

  return signedTxXdr;
}
