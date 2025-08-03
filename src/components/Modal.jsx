import { createPortal } from "react-dom";

export default function Modal({ onClose, children }) {
  return createPortal(
    <div className="fixed h-[100vh] w-full z-50">
      <div
        className={
          "absolute w-full h-full flex items-center justify-center bg-stone-950/80 bg-opacity-50 transition-opacity"
        }
        onClick={onClose}
      />
      <div className="absolute top-1/2 left-1/2 -translate-1/2 bg-white rounded-lg shadow-lg p-6 max-w-lg w-full">
        {children}
        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="bg-stone-300 hover:bg-stone-400 py-1 px-2 rounded-xl"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.getElementById("modal")
  );
}
