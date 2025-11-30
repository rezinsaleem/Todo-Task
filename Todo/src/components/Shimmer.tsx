import React from "react";

interface shimmerProps {
  width: string;
  height: string;
  borderRadius: string;
  shimmerColor?: string;
  count?: number;
  children?: React.ReactNode;
  minWidth?: string;
}

const Shimmer = ({
  width = "100%",
  height = "100%",
  borderRadius = "8px",
  shimmerColor = "#f6f7f8", //#f6f7f8 //transparent
  children,
  count = 1,
  minWidth = "100%",
}: shimmerProps) => {
  const shimmerStyle: React.CSSProperties = {
    width,
    height,
    borderRadius,
    background: `linear-gradient(-45deg, ${shimmerColor} 25%, #4B180F1A 50%, ${shimmerColor} 75%)`,
    backgroundSize: "200% 100%",
    animation: `shimmerAnimation 3s infinite`,
    position: "relative",
    overflow: "hidden",
    minWidth,
  };

  return (
    <>
      <style>
        {`
          @keyframes shimmerAnimation {
            0% {
              background-position: 200% 0;
            }
            100% {
              background-position: -200% 0;
            }
          }
        `}
      </style>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={shimmerStyle}>
          {children}
        </div>
      ))}
    </>
  );
};

export default Shimmer;
