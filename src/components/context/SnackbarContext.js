import { createContext, useState, useContext } from "react";

const SnackbarContext = createContext();

export function SnackContext({ children }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const showSnackbar = (msg) => {
    setMessage(msg);
    setOpen(true);

    setTimeout(() => setOpen(false), 1500);
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar, open, message }}>
      {children}
    </SnackbarContext.Provider>
  );
}

export const useSnackbar = () => useContext(SnackbarContext);