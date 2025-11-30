const BaseLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative w-full h-full overflow-hidden">

      {/* Top Left Blob */}
      <img
        className="
          absolute
          w-92 h-[17.8rem]
          -top-[55px] -left-[88px]
          opacity-100
          z-0
        "
        src={'/Ellipse2.png'}
        alt=""
      />

      {/* Right Bottom Blob */}
      <img
        className="
          absolute
          w-145.5 h-120
          top-0 -right-0.5
          bottom-1/2 translate-y-1/2
          opacity-100
          z-0
        "
        src={'/Ellipse1.png'}
        alt=""
      />

      {/* Glass Wrapper */}
      <div
        className="
          relative
          w-screen h-screen 
          bg-white/30
          backdrop-blur-[120px] 
          overflow-hidden
          z-20
        "
      >
        {/* PAGE CONTENT GOES HERE */}
        {children}
      </div>
    </div>
  );
};

export default BaseLayout;
