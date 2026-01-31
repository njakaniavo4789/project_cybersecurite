import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home/Home";
import CosmicLogin from "./Login/Login";

function App() {
  return (
    <Router>
      <Routes>
        {/* Page Home accessible via /home */}
        <Route path="/home" element={<Home />} />

        {/* Page Login accessible via /login */}
        <Route path="/login" element={<CosmicLogin />} />
      </Routes>
    </Router>
  );
}

export default App;
