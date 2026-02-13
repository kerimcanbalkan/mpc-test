import React from "react";


interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  onClick: () => void;
}

function CustomButton({
  onClick,
  variant = "primary",
  children,
  disabled,
  className = "",
  ...attributes
}: Props) {
  const baseStyle =
    "font-medium border-0 active:scale-95 transition";

  const variants = {
    "primary": "bg-blue text-background",
    "secondary": "border-foreground text-foreground",
    "disabled": "bg-red text-background"
  };

  return (
    <button
      onClick={() => onClick()}
      disabled={disabled}
      {...attributes}
      className={`${baseStyle} ${disabled ? variants["disabled"] : variants[variant]} ${className} ${disabled ? "bg-gray" : ""}`}
    >
      {children}
    </button>
  );
}

export default CustomButton;
