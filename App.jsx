import { Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";

function Welcome() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome 🎉</h1>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/welcome" element={<Welcome />} />
    </Routes>
  );
}

export default App;