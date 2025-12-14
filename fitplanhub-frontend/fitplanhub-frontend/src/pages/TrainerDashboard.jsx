// src/pages/TrainerDashboard.jsx
import { useState } from "react";
import TrainerImage from "../assets/trainer1.png"; // add your trainer PNG here

export function TrainerDashboard() {
  const [plans, setPlans] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");

  const handleAddPlan = (e) => {
    e.preventDefault();
    const newPlan = { id: Date.now(), title, price, duration };
    setPlans([...plans, newPlan]);
    setTitle(""); 
    setPrice(""); 
    setDuration("");
  };

  const handleDelete = (id) => {
    setPlans(plans.filter((plan) => plan.id !== id));
  };

  return (
    <div className=" w-full min-h-screen bg-orange-50 p-8">
      <h1 className="text-3xl font-bold text-orange-500 mb-6">Trainer Dashboard</h1>

      {/* Flex container for form + image */}
      <div className="flex flex-col md:flex-row gap-8 bg-orange-50 p-4 rounded-xl">
        {/* Form Section */}
        <form
          onSubmit={handleAddPlan}
          className="flex-1 bg-white p-6 rounded-xl shadow-md space-y-4"
        >
          <h2 className="text-xl font-semibold text-orange-500">Create New Plan</h2>
          <input
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            placeholder="Plan Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            placeholder="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <input
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            placeholder="Duration (days)"
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />
          <button className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-lg shadow">
            Add Plan
          </button>
        </form>

        {/* Trainer Image Section */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src={TrainerImage}
            alt="Trainer"
            className="w-64 h-64 rounded-full shadow-lg object-cover"
          />
        </div>
      </div>

      {/* Your Plans */}
      <h2 className="text-2xl font-bold text-orange-500 mt-8 mb-4">Your Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold mb-2">{plan.title}</h3>
            <p className="text-gray-700 mb-1">Price: ${plan.price}</p>
            <p className="text-gray-700 mb-3">Duration: {plan.duration} days</p>
            <button
              onClick={() => handleDelete(plan.id)}
              className="bg-red-400 hover:bg-red-500 text-white px-4 py-2 rounded-lg shadow"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
