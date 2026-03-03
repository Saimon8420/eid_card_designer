import { useState, useMemo } from "react";
import OpenContext from "./OpenContext";

const OpenContextProvider = ({ children }) => {
  const [leftSidebarTab, setLeftSidebarTab] = useState("templates");
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [rightPanelVisible, setRightPanelVisible] = useState(true);
  const [activeModal, setActiveModal] = useState(null);

  const value = useMemo(() => ({
    leftSidebarTab, setLeftSidebarTab,
    sidebarVisible, setSidebarVisible,
    rightPanelVisible, setRightPanelVisible,
    activeModal, setActiveModal,
  }), [leftSidebarTab, sidebarVisible, rightPanelVisible, activeModal]);

  return (
    <OpenContext.Provider value={value}>
      {children}
    </OpenContext.Provider>
  );
};

export default OpenContextProvider;
