function Navbar() {
  return (
    <nav className="
fixed w-full top-0 z-50
bg-slate-900/70
backdrop-blur-lg
border-b border-slate-700
">

      
      <h1 className="text-2xl font-bold text-blue-600">
        MyPortfolio
      </h1>

      <div className="space-x-6 font-medium">
        <a href="#about" className="hover:text-blue-400 transition
">About</a>
        <a href="#skills" className="hover:text-blue-400 transition
">Skills</a>
        <a href="#projects" className="hover:text-blue-400 transition
">Projects</a>
        <a href="#contact" className="hover:text-blue-400 transition
">Contact</a>
      </div>

    </nav>
  );
}

export default Navbar;
