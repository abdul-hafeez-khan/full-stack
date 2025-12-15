export default function Dashboard() {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Pets", value: 120 },
          { label: "Adopted", value: 45 },
          { label: "Pending Requests", value: 12 },
        ].map((card) => (
          <div key={card.label} className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">{card.label}</h3>
            <p className="text-3xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
