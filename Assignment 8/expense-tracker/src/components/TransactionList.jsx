
import { Trash2 } from "lucide-react";

function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transaction-list">
      {transactions.length === 0 ? (
        <p className="empty">No transactions found.</p>
      ) : (
        transactions.map((item) => (
          <div className="transaction-item" key={item.id}>
            <div className="transaction-info">
              <h3>{item.title}</h3>
              <p>{item.category} • {item.date}</p>
            </div>

            <div className="transaction-action">
              <strong className={
                item.type === "Income" ? "income" : "expense"
              }>
                {item.type === "Income" ? "+" : "-"}
                ₹{Number(item.amount).toLocaleString("en-IN")}
              </strong>

              <button
                className="delete-btn"
                onClick={() => onDelete(item.id)}
                title="Delete transaction"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TransactionList;
