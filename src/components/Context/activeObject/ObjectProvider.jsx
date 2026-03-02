import { useState, useMemo } from "react";
import ActiveObjectContext from "./ObjectContext";

export const ObjectProvider = ({ children }) => {
  const [activeObject, setActiveObject] = useState(null);

  const value = useMemo(() => ({
    activeObject, setActiveObject,
  }), [activeObject]);

  return (
    <ActiveObjectContext.Provider value={value}>
      {children}
    </ActiveObjectContext.Provider>
  );
};
