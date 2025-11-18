import { useState } from "react";
import OpenContext from "./OpenContext";

const IconContextProvider = ({ children }) => {
  const [openSetting, setOpenSetting] = useState(false);
  const [openObjectPanel, setOpenObjectPanel] = useState(false);
  const [tabValue, setTabValue] = useState("icons");
  const [captureOpen, setCaptureOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [openPanel, setOpenPanel] = useState(false);
  return (
    <OpenContext.Provider
      value={{
        openSetting,
        setOpenSetting,
        openObjectPanel,
        setOpenObjectPanel,
        tabValue,
        setTabValue,
        captureOpen,
        setCaptureOpen,
        rightPanelOpen,
        setRightPanelOpen,
        leftPanelOpen,
        setLeftPanelOpen,
        openPanel,
        setOpenPanel,
      }}
    >
      {children}
    </OpenContext.Provider>
  );
};

export default IconContextProvider;
