import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./components/Home/Home";
import Invitation from "./components/Invitation/Invitation";
import Error from "./components/Error/Error";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container centered">
        <Routes>
          <Route path="/" element={<Error />} />
          <Route path="/:fam" element={<Home />} />
          <Route path="/invitacion/:fam" element={<Invitation />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
