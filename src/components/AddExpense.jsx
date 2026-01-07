import { useState, useEffect } from "react";

export default function AddExpense({ onAdd }) {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e?.preventDefault();
    const entry = {
      id: Date.now(),
      amount: Number(amount) || 0,
      category,
      date,
    };
    onAdd && onAdd(entry);
    setAmount("");
    setCategory("");
    setDate("");
  };

  return (
    <div className="w-4/7">
      <label>
        <header className="text-3xl underline">ADD EXPENSE</header>
      </label>
      <form
        className="mt-4 ml-5 text-2xl border-2 border-amber-600 p-10 rounded-4xl"
        onSubmit={handleSubmit}
      >
        <div className=" flex justify-between">
          <label htmlFor="amount">AMOUNT : </label>
          <input
            className="border-2 rounded-xl p-1 pl-3"
            type="number"
            value={amount}
            placeholder="Expense Amount"
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="mt-3.5 flex justify-between">
          <label htmlFor="categories">CATEGORY : </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-1 px-2.5 rounded-lg border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <option value="">--Select--</option>
            <option value={"Groceries"}>Groceries</option>
            <option value={"Snacks"}>Snacks</option>
            <option value={"Travel"}>Travel</option>
            <option value={"Rent"}>Rent</option>
          </select>
        </div>
        <div className="mt-3.5 flex justify-between">
          <label htmlFor="date">DATE : </label>
          <input
            value={date}
            onChange={(e) => setDate(e.target.value)}
            type="date"
          />
        </div>
        <button
          className="cursor-pointer bg-green-400 px-6 py-2 rounded-2xl mt-8 hover:shadow-black hover:shadow"
          type="submit"
        >
          ADD
        </button>
      </form>
    </div>
  );
}
