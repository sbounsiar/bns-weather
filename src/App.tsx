import { Routes, Route } from "react-router-dom";
import Elements from "./pages/Elements";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <div className="min-h-screen!">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/elements" element={<Elements />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
