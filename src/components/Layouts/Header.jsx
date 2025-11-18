import { AlignLeft, AlignRight } from "lucide-react";
import { useContext } from "react";
import OpenContext from "../Context/openContext/OpenContext";

const Header = () => {
  const { leftPanelOpen, rightPanelOpen, setRightPanelOpen, setLeftPanelOpen } =
    useContext(OpenContext);

  return (
    <div className="bg-[#f2e6f8] w-full flex items-center p-4 shadow-md">
      {!leftPanelOpen && (
        <p
          className="mr-auto flex-wrap gap-1 cursor-pointer text-xs items-center font-semibold xl:flex lg:flex md:flex"
          onClick={() => setLeftPanelOpen(true)}
        >
          <AlignLeft />
          <span className="hidden xl:block lg:block md:block sm:block">
            Add Element
          </span>
        </p>
      )}

      {leftPanelOpen && rightPanelOpen && (
        <h1 className="font-semibold">React Canvas</h1>
      )}

      {!leftPanelOpen && !rightPanelOpen && (
        <h1 className="font-semibold">React Canvas</h1>
      )}

      {!rightPanelOpen && (
        <p
          className="ml-auto flex-wrap gap-1 cursor-pointer text-xs items-center font-semibold xl:flex lg:flex md:flex"
          onClick={() => setRightPanelOpen(true)}
        >
          {" "}
          <span className="hidden xl:block lg:block md:block sm:block">
            Edit Panel
          </span>
          <AlignRight />
        </p>
      )}
    </div>
  );
};

export default Header;

