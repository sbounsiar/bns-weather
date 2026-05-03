import { Routes, Route } from "react-router-dom";
import Elements from "./pages/Elements";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/elements" element={<Elements />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
