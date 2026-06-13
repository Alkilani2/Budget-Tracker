import React from "react";

function Balance({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const total = income - expense;

  return (
    <div className="balance">
      <div className="balance-card">
        <h3>Gesamtbilanz</h3>
        <p className={total >= 0 ? "positive" : "negative"}>
          {total.toFixed(2)} €
        </p>
      </div>
      <div className="summary">
        <div className="income">
          <h4>Einnahmen</h4>
          <p>+{income.toFixed(2)} €</p>
        </div>
        <div className="expense">
          <h4>Ausgaben</h4>
          <p>-{expense.toFixed(2)} €</p>
        </div>
      </div>
    </div>
  );
}

export default Balance;
