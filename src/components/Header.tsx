// Title and theme switcher
import { Settings } from "lucide-react";

interface HeaderProps {
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header = ({ setIsModalOpen }: HeaderProps) => {
  return (
    <div className="mb-10! relative">
      <button
        className="btn btn-glass btn-option absolute right-0 top-0"
        onClick={() => setIsModalOpen(true)}
      >
        <Settings size={20} />
      </button>
      <h1 className="text-2xl! font-bold!">
        Weather <span className="text-xs font-normal text-slate-400">BNS</span>
      </h1>
    </div>
  );
};

export default Header;
