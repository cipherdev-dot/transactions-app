import { type Transaction } from "./types";

export const transactions: Transaction[] = [
  { id: "TXN001", amount: 25000, status: "Success", date: "2025-01-01" },
  { id: "TXN002", amount: 12000, status: "Failed", date: "2025-01-02" },
  { id: "TXN003", amount: 8000, status: "Pending", date: "2025-01-03" },
  { id: "TXN004", amount: 56000, status: "Success", date: "2025-01-04" },
  { id: "TXN005", amount: 1500, status: "Failed", date: "2025-01-05" },
  { id: "TXN006", amount: 34000, status: "Pending", date: "2025-01-06" },
  { id: "TXN007", amount: 9200, status: "Success", date: "2025-01-07" },
  { id: "TXN008", amount: 41000, status: "Success", date: "2025-01-08" },
];
