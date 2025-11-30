const Navbar = () => {

  return (
    <nav className="sticky top-0 z-50 pl-5 text-black shadow-xs bg-white/20 backdrop-blur-lg">
      <div className="flex items-center justify-between mx-auto max-w-7xl md:justify-between">

        <div className="flex items-center justify-center flex-1 md:justify-start">
            <img src="/justdoit.png" alt="EcoTrack Logo" className="w-18 h-18" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
