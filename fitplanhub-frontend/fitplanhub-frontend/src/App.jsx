import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import { Login } from "./pages/Auth/Login";
import { SignUp } from "./pages/Auth/SignUp";
import { TrainerDashboard } from "./pages/TrainerDashboard";
import { PlanDetails } from "./pages/PlanDetails";
import { UserFeed } from "./pages/UserFeed";
import { TrainerProfile } from "./pages/TrainerProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/trainer" element={<TrainerDashboard />} />
        <Route path="/plan/:id" element={<PlanDetails />} />
        <Route path="/feed" element={<UserFeed />} />
        <Route path="/trainer/:id" element={<TrainerProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


//  INFOR OF WORK:
// for the frontend we have used ReactJS with Vite as the build tool and for the backend we have used NodeJS with Express framework.
// the apis are cross checked from the postman api client both frontend and backend.


// The frontend contain the different routes files
// 1.for starting the server we use app.js file in backend with npm run dev and if you run the terminal you are able to see the pages 
// a. loginpage:POST  localhost:5173/api/auth/login
// b. signup page: POST localhost:5173/api/auth/signup
// c. trainer dashboard:  localhost:5173/trainer
// d. user feed: localhost:5173/feed
// e. plan details: localhost:5173/plan/:id
// f. trainer profile: localhost:5173/trainer/:id


//2. The backend contain the different routes files in routes folder        
// 1.auth.js: localhost:1000/api/auth/login  and localhost:1000/api/auth/login
// 2.signup.js:localhost:1000/api/auth/signup
// 3.plan.js: localhost:1000/api/plans
// 4.trainer.js: localhost:1000/api/trainers
// 5.user.js: localhost:1000/api/users 
// http://localhost:5173/trainer/1
// http://localhost:5173/trainer
// http://localhost:5173/feed
//refer to app.jsx of the frontend for more routes.

// The data is stored in json files in the utils folder using fileHelper.js to read and write the data.
// use fetch api to connect the frontend with backend.
// use npm packages like express, cors, body-parser etc.
// The application is a simple fitness plan hub where trainers can create and manage fitness plans, and users can view and follow these plans on the subscription basis.
