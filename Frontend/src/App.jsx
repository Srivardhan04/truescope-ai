import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Landing } from "./components/Landing";
import Recorder from "./components/Recorder"; 
import UnifiedMediaRecorder from "./components/UnifiedMediaRecorder";
import Admin from "./components/Admin";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/Recorder" element={<Recorder />} />
          <Route path="/UnifiedMediaRecorder" element={<UnifiedMediaRecorder />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
