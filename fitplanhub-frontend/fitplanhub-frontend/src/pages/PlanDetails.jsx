import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export function PlanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock plan data (later comes from backend)
  const plan = {
    id,
    title: "Fat Loss Beginner Plan",
    trainer: "John Doe",
    price: 30,
    duration: 30,
    description:
      "This plan includes full body workouts, cardio routines, and diet guidance designed specially for beginners to lose fat safely.",
    previewPoints: [
      "3 workouts per week",
      "Basic meal guidance",
      "Beginner-friendly exercises",
    ],
  };

  // Mock states
  const [isSubscribed, setIsSubscribed] = useState(false);
  const isLoggedIn = true; // later from auth
  const role = "user"; // user | trainer

  const handleSubscribe = () => {
    if (!isLoggedIn) {
      alert("Please login to subscribe");
      navigate("/login");
      return;
    }

    alert("Payment successful! You now have full access.");
    setIsSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-orange-50 p-8 flex justify-center">
      <div className="bg-white p-6 rounded-xl shadow w-full max-w-lg">
        <h2 className="text-3xl font-bold text-orange-500 mb-3">
          {plan.title}
        </h2>

        <p className="text-gray-700 mb-1">
          <span className="font-semibold">Trainer:</span> {plan.trainer}
        </p>
        <p className="text-gray-700 mb-1">
          <span className="font-semibold">Price:</span> ${plan.price}
        </p>

        {/* PREVIEW CONTENT */}
        {!isSubscribed && role === "user" && (
          <>
            <div className="mt-4">
              <h3 className="font-semibold text-lg mb-2">
                What you’ll get (Preview)
              </h3>
              <ul className="list-disc ml-5 text-gray-600">
                {plan.previewPoints.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-orange-50 p-4 rounded">
              <p className="text-gray-700 mb-3">
                   Full plan details are locked.
              </p>
              <button
                onClick={handleSubscribe}
                className="bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded w-full"
              >
                Subscribe to Unlock Full Plan
              </button>
            </div>
          </>
        )}

        {/* FULL ACCESS */}
        {isSubscribed && (
          <>
            <div className="mt-4">
              <h3 className="font-semibold text-lg mb-2">
                Full Plan Details
              </h3>
              <p className="text-gray-700 mb-2">
                <span className="font-semibold">Duration:</span>{" "}
                {plan.duration} days
              </p>
              <p className="text-gray-600">{plan.description}</p>
            </div>
          </>
        )}

        {/* TRAINER VIEW */}
        {role === "trainer" && (
          <div className="mt-4 bg-green-50 p-4 rounded">
            <p className="text-green-700 font-semibold">
              Trainer View: You have full access by default.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
