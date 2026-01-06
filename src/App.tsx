import { useState } from "react";
import { transactions } from "./data";
import { type TransactionStatus } from "./types";

const statusStyles: Record<TransactionStatus, string> = {
  Success: "bg-green-100 text-green-700",
  Failed: "bg-red-100 text-red-700",
  Pending: "bg-yellow-100 text-yellow-700",
};

function App() {
  const [filter, setFilter] = useState<"All" | TransactionStatus>("All");

  const filteredTransactions =
    filter === "All"
      ? transactions
      : transactions.filter((t) => t.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Page Title */}
        <h1 className="text-2xl font-bold mb-6">Transactions</h1>

        {/* Filter */}
        <div className="mb-4">
          <select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as "All" | TransactionStatus)
            }
            className="border rounded px-3 py-2"
          >
            <option value="All">All</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        {/* Transactions Table */}
        <div className="overflow-x-auto bg-white rounded shadow">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3">Transaction ID</th>
                <th className="text-left p-3">Amount (₦)</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((txn) => (
                <tr key={txn.id} className="border-t">
                  <td className="p-3">{txn.id}</td>
                  <td className="p-3">₦{txn.amount.toLocaleString()}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${statusStyles[txn.status]}`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className="p-3">{txn.date}</td>
                </tr>
              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-500">
                    No transactions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
