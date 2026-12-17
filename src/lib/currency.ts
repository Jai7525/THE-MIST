/**
 * Formats an integer amount in Indian Rupees (INR) using the en-IN grouping system.
 */
export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}
