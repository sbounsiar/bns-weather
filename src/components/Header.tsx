// Title and theme switcher
import { useTheme } from "../hooks/useTheme";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="mb-12! relative">
      <button
        onClick={toggleTheme}
        className="btn btn-primary absolute right-0 top-0"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>
      <h1 className="text-2xl! font-bold!">
        Weather <span className="text-xs font-normal text-slate-400">BNS</span>
      </h1>
    </div>
  );
};

export default Header;
