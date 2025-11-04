"use client";
import { useEffect, useState } from "react";
import { Connection, PublicKey } from "@solana/web3.js";
import axios from "axios";

const SOLANA_RPC = "https://api.mainnet-beta.solana.com";
const TOKEN_MINT_ADDRESS = "YOUR_MEMECOIN_MINT_ADDRESS";

export default function WalletDashboard() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<number>(0);
  const [transactions, setTransactions] = useState<any[]>([]);

  const connectWallet = async () => {
    if ((window as any).solana?.isPhantom) {
      const resp = await (window as any).solana.connect();
      setWalletAddress(resp.publicKey.toString());
    }
  };

  const fetchBalance = async () => {
    if (!walletAddress) return;
    const connection = new Connection(SOLANA_RPC);
    // TODO: fetch SPL token balance

    axios
      .get(`${SOLANA_RPC}`)
      .then((response: any) => {
        console.log(response.data);
      })
      .catch((error: any) => {
        console.error(error);
      });
  };

  const fetchTransactions = async () => {
    if (!walletAddress) return;
    const connection = new Connection(SOLANA_RPC);
    // TODO: fetch last 5 transactions
  };

  useEffect(() => {
    fetchBalance();
    fetchTransactions();
    // TODO: subscribe to real-time updates
  }, [walletAddress]);

  return (
    <div>
      <h1>Solana Wallet Dashboard</h1>
      {!walletAddress && (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
      {walletAddress && (
        <>
          <p>Wallet: {walletAddress}</p>
          <p>Balance: {balance}</p>
          <h2>Recent Transactions</h2>
          <ul>
            {transactions.map((tx, idx) => (
              <li key={idx}>{tx.signature}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
