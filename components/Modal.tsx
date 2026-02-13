import { useEffect } from "react";

type Props = {
  message: string;
  variant: "success" | "error";
  onClose: () => void;
  visible: boolean;
};

export default function Modal({ message, variant, onClose, visible }: Props) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        onClose();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  const bgColor = variant === "success" ? "bg-blue" : "bg-red";

  return (
    <div
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 ${
        visible ? "" : "hidden"
      }`}
    >
      <div className={`p-6 rounded-md shadow-lg ${bgColor} text-white max-w-sm w-full text-center`}>
        <p>{message}</p>
      </div>
    </div>
  );
}
