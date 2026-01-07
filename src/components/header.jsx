export default function Header() {
  return (
    <div className="mt-5 relative max-w-full place-self-center">
      <img
        src="src\assets\brush-bg.jpg"
        className="absolute inset-0 w-full h-full fade-edges opacity-40 blur-sm"
        alt="brush stroke"
      />
      <h1 className="relative font-bold text-7xl text-outline p-5">
        Expense Tracker
      </h1>
    </div>
  );
}
