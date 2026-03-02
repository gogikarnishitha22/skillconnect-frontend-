import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";
import FreelancerProfile from "./pages/FreelancerProfile";


function App() {
  return (
    <BrowserRouter>
      <div className="main-wrapper">
        <div className="app-header">
          <h1>SKILLCONNECT</h1>
          <p>Connect Skills to Opportunities 🚀</p>
        </div>

        <div className="content-box">
          <Routes>

            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/freelancer-profile" element={<FreelancerProfile />} />

          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
