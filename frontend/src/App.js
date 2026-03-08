import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Summarize from "./pages/Summarize";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Chat from "./pages/Chat";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/summarize" element={<Summarize />} /><Route
path="/chat"
element={
<ProtectedRoute>
<Chat/>
</ProtectedRoute>
}
/>

<Route
path="/summarize"
element={
<ProtectedRoute>
<Summarize/>
</ProtectedRoute>
}
/>
      </Routes>
    </Router>
  );
}

export default App;