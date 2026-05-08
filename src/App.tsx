import { Routes, Route } from "react-router-dom";
import Elements from "./pages/Elements";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import { WeatherProvider } from "./context/WeatherContext";
import { ThemeProvider } from "./context/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <WeatherProvider>
        <div className="min-h-screen!">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/elements" element={<Elements />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </WeatherProvider>
    </ThemeProvider>
  );
};

export default App;
