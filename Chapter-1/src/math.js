export function calculateFee(amount, rate) {
  if (typeof amount !== "number" || Number.isNaN(amount) || amount < 0) {
    throw new Error("Invalid amount");
  }
  return amount * rate;
}
