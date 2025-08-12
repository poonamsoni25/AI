import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import VoltAthleticsMockups from "./pages/VoltAthleticsMockups";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/volt" replace />} />
          <Route path="/volt" element={<VoltAthleticsMockups />} />
          <Route path="*" element={<Navigate to="/volt" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;