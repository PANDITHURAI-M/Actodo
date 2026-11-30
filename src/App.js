import "./App.css";
import Login from "./pages/Login";
import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
function App() {
  const [users, setUsers] = useState([
    {
      uName: "Pandithurai",
      pword: "4927",
    },
  ]);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Login users={users} setUsers={setUsers} />}
          />
          <Route
            path="/signup"
            element={<Signup users={users} setUsers={setUsers} />}
          />
          <Route path="/landing" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
