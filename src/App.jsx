import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./components/Home/Home";
import Invitation from "./components/Invitation/Invitation";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container centered">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/invitacion" element={<Invitation />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
