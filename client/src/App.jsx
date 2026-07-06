import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Question from "./pages/Question";
import UserLoader from "./components/UserLoader";

function App() {
  const token = useSelector((state) => state.auth.token);

  return (
    <BrowserRouter>
      <UserLoader />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={token ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/question/:id"
          element={token ? <Question /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
