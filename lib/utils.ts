export { cn } from "cn"

const STATUS_LABELS: Record<string, string> = {
  pending: "Pending",
  inprogress: "In Progress",
  done: "Done",
  canceled: "Canceled",
};

export function formatStatus(status: string): string {
  return STATUS_LABELS[status] ?? status;
}

export function formatCurrency(amount: number): string {
  return `৳${amount.toLocaleString()}`;
}
