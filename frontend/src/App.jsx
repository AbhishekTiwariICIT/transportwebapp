import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Components/pages/Dashboard";
import BusRegistration from "./Components/pages/BusRegistration";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-bus" element={<BusRegistration />} />
      </Routes>
    </BrowserRouter>
  );
}
