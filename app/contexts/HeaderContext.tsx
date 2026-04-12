// contexts/HeaderContext.tsx
import { createContext, useContext, useState } from "react";

interface HeaderContextType {
  showPlayButton: boolean;
  setShowPlayButton: (show: boolean) => void;
  onPlayPress: () => void;
  setOnPlayPress: (callback: () => void) => void;
}

const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

export function HeaderProvider({ children }: { children: React.ReactNode }) {
  const [showPlayButton, setShowPlayButton] = useState(true);
  const [onPlayPress, setOnPlayPress] = useState(() => () => {});

  return (
    <HeaderContext.Provider value={{ 
      showPlayButton, 
      setShowPlayButton,
      onPlayPress,
      setOnPlayPress
    }}>
      {children}
    </HeaderContext.Provider>
  );
}

export const useHeader = () => {
  const context = useContext(HeaderContext);
  if (!context) throw new Error("useHeader must be used within HeaderProvider");
  return context;
};