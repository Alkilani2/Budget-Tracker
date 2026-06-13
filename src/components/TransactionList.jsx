import React from "react";

function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transaction-list">
      <h3>Transaktionen</h3>
      {transactions.length === 0 ? (
        <p className="empty">Noch keine Einträge.</p>
      ) : (
        <ul>
          {transactions.map((t) => (
            <li key={t.id} className={t.type}>
              <div className="info">
                <span className="description">{t.description}</span>
                <span className="category">{t.category}</span>
                <span className="date">{t.date}</span>
              </div>
              <div className="amount">
                <span className={t.type}>
                  {t.type === "income" ? "+" : "-"}
                  {t.amount.toFixed(2)} €
                </span>
                <button onClick={() => onDelete(t.id)}>×</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransactionList;
