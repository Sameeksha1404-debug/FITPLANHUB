import { useNavigate } from "react-router-dom";
import LandingImage from "../assets/landing-image.png";

export function LandingPage() {
  const navigate = useNavigate();

  // Dummy plans (preview only)
  const plans = [
    {
      id: 1,
      title: "Weight Loss Plan",
      description: "4-week fat burning workout & diet plan",
    },
    {
      id: 2,
      title: "Muscle Gain Plan",
      description: "Strength training & protein-focused diet",
    },
    {
      id: 3,
      title: "Yoga & Flexibility",
      description: "Daily yoga routines for flexibility & calm",
    },
  ];

  return (
    <div className="bg-white">
      {/* HERO SECTION */}
      <div className="flex min-h-screen">
        {/* Left */}
        <div className="flex-1 flex flex-col justify-center p-10">
          <h1 className="text-4xl font-bold text-orange-500 mb-4">
            Welcome to FitPlanHub
          </h1>
          <p className="text-gray-700 mb-6">
            Find the best trainers, follow fitness plans, and achieve your goals!
          </p>

          <div className="space-x-4">
            <button
              className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded shadow"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
            <button
              className="border border-orange-400 text-orange-500 px-6 py-2 rounded hover:bg-orange-50 shadow"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>

          <p className="mt-4 text-gray-600">
            Already signed up? Login directly. If not, please Sign Up first.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center items-center">
          <img
            src={LandingImage}
            alt="Landing Illustration"
            className="w-4/5 rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* PLANS PREVIEW SECTION */}
      <div className="py-16 px-10 bg-orange-50">
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-10">
          Popular Fitness Plans (Preview)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white p-6 rounded-lg shadow relative"
            >
              {/* Blur overlay */}
              <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center rounded-lg">
                <button
                  onClick={() => navigate("/login")}
                  className="bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded"
                >
                  Login to View Full Plan
                </button>
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {plan.title}
              </h3>
              <p className="text-gray-600">{plan.description}</p>

              <ul className="mt-4 text-sm text-gray-500 list-disc ml-4">
                <li>Workout Schedule</li>
                <li>Diet Guidance</li>
                <li>Trainer Support</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
