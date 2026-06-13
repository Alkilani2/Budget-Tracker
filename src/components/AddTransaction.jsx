import React, { useState } from "react";

function AddTransaction({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Essen");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || !amount.trim()) return;

    const transaction = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString("de-DE"),
    };

    onAdd(transaction);

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("Essen");
  };

  return (
    <div className="add-transaction">
      <h3>Neue Transaktion</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Beschreibung (z.B. Gehalt, Miete)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Betrag in €"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          step="0.01"
          min="0"
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Ausgabe</option>
          <option value="income">Einnahme</option>
        </select>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Essen">Essen</option>
          <option value="Miete">Miete</option>
          <option value="Gehalt">Gehalt</option>
          <option value="Freizeit">Freizeit</option>
          <option value="Transport">Transport</option>
          <option value="Sonstiges">Sonstiges</option>
        </select>

        <button type="submit">Hinzufügen</button>
      </form>
    </div>
  );
}

export default AddTransaction;
