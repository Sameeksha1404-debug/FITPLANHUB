// src/pages/UserFeed.jsx
export function UserFeed() {
  const feed = [
    { id: 1, title: "Fat Loss Beginner", trainer: "John Doe", purchased: true },
    { id: 2, title: "Muscle Gain", trainer: "Jane Smith", purchased: false },
  ];

  return (
    <div className="min-h-screen bg-orange-50 p-8">
      <h1 className="text-3xl font-bold text-orange-500 mb-6">Your Feed</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {feed.map((plan) => (
          <div key={plan.id} className="bg-white p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{plan.title}</h2>
            <p>Trainer: {plan.trainer}</p>
            {plan.purchased && <span className="text-green-500 font-bold">Purchased</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
