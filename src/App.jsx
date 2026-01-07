import { useState, useEffect } from "react";
import Header from "./components/header";
import AddExpense from "./components/AddExpense";
import Log from "./components/logs";
import TotalExp from "./components/totalexpense";
import "./App.css";

export default function App() {
  const [logs, setLogs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("logs")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("logs", JSON.stringify(logs));
  }, [logs]);

  const addLog = (entry) => {
    setLogs((prev) => [entry, ...prev]);
  };

  return (
    <div>
      <div className="mt-5 relative max-w-full place-self-center">
        <Header />
      </div>
      <div className="flex flex-row justify-between p-10 mt-18">
        <AddExpense onAdd={addLog} />
        <Log logs={logs} />
      </div>
      <TotalExp logs={logs} />
    </div>
  );
}
