const transactions = [
  { hash: "0x111", amount: 500n, status: "confirmed" },
  { hash: "0x222", amount: 200n, status: "pending" },
  { hash: "0x333", amount: 800n, status: "confirmed" }
];

// 1. Keep only confirmed transactions, then get their hashes
const confirmedHashes = transactions
  .filter((tx) => tx.status === "confirmed")
  .map((tx) => tx.hash);

// 2. Add up confirmed amounts using BigInt
const totalConfirmed = transactions
  .filter((tx) => tx.status === "confirmed")
  .reduce((sum, tx) => sum + tx.amount, 0n);

console.log("Confirmed Hashes:", confirmedHashes);
console.log("Total Amount:", totalConfirmed);
