async function getChainId() {
  try {
    const response = await fetch("https://ethereum-sepolia-rpc.publicnode.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        method: "eth_chainId",
        params: [],
        id: 1
      })
    });

    if (!response.ok) {
      throw new Error(`Network failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("Sepolia Chain ID (Hex):", data.result);
    console.log("Sepolia Chain ID (Decimal):", parseInt(data.result, 16));
  } catch (error) {
    console.error("Failed to reach node:", error.message);
  }
}

getChainId();
