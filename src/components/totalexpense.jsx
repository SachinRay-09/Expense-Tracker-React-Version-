export default function TotalExp({ logs = [] }) {
  const now = Date.now();
  const THIRTY_DAYS = 30 * 24 * 3600 * 1000;
  const total = logs
    .filter((l) => l.date && now - new Date(l.date).getTime() <= THIRTY_DAYS)
    .reduce((s, l) => s + (Number(l.amount) || 0), 0);
  return (
    <div className="ml-12 mt-20 w-3/8">
      <h1 className="text-3xl bg-cyan-500 text-white p-2.5 rounded-2xl text-center font-bold shadow-2xl shadow-black">
        Total Spent in Last 30 Days : $ {total}
      </h1>
    </div>
  );
}
