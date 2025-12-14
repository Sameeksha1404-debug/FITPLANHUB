// src/pages/TrainerProfile.jsx
import React from "react";
import TrainerImage from "../assets/trainer1.png"; // trainer PNG

export function TrainerProfile() {
  const trainer = { name: "John Doe", bio: "Certified Fitness Trainer specializing in fat loss and muscle gain programs." };
  const plans = [
    { id: 1, title: "Fat Loss Beginner", price: 30 },
    { id: 2, title: "Muscle Gain", price: 50 },
  ];

  return (
    <div className="min-h-screen bg-orange-50 p-8">
      {/* Trainer Info */}
      <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center mb-8">
        <img
          src={TrainerImage}
          alt={trainer.name}
          className="w-32 h-32 rounded-full mb-4 shadow-lg"
        />
        <h1 className="text-2xl font-bold text-orange-500 mb-2">{trainer.name}</h1>
        <p className="text-gray-700 text-center mb-4">{trainer.bio}</p>
        <button className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-lg shadow">
          Follow / Unfollow
        </button>
      </div>

      {/* Trainer Plans */}
      <h2 className="text-xl font-bold text-orange-500 mb-4">Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <h3 className="text-lg font-semibold mb-2">{plan.title}</h3>
            <p className="text-gray-700 mb-2">Price: ${plan.price}</p>
            <button className="bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded-lg shadow">
              View Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
