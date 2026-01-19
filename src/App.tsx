import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import SignUpPage from "./components/SignUp";
import Recover from "./components/Recover";
import ConfirmPage from "./components/Confirm";

function App() {
  return (
    <Router>
      <Routes>
        {/* 기본 진입 */}
        <Route path="/" element={<Login />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/recover" element={<Recover />} />
        <Route path="/confirm" element={<ConfirmPage />} />
      </Routes>
    </Router>
  );
}

export default App;