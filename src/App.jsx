import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Homepage from "./components/Homepage";
import AddBook from "./components/AddBook";
import About from "./components/About";
import Contact from "./components/Contact";



function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/addbook" element={<AddBook />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}

export default App;
