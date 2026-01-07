export default function Log({ logs = [] }) {
  return (
    <div className="w-4/11">
      <label>
        <header className="text-3xl underline">LOGS</header>
      </label>
      <div className="ml-5 mt-4 text-2xl border-2 border-amber-400 p-10 rounded-4xl ">
        {logs.length === 0 ? (
          <p>No logs yet</p>
        ) : (
          <ul className="space-y-3">
            <li className="flex justify-between p-2 border rounded">
              <span>Amount</span>
              <span>Category</span>
              <span>Date</span>
            </li>
            {logs.map((l) => (
              <li
                key={l.id}
                className="flex justify-between p-2 border rounded"
              >
                <span>{l.amount}</span>
                <span>{l.category || "-"}</span>
                <span>{l.date || "-"}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
