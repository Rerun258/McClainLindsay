export default function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-night/80 backdrop-blur">
      <div className="wrap flex flex-col gap-2 py-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <a href="#top" className="font-semibold text-white">
          McClain Lindsay
        </a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-1">
          <a className="hover:text-white" href="#about">About</a>
          <a className="hover:text-white" href="#projects">Projects</a>
          <a className="hover:text-white" href="#experience">Experience</a>
          <a className="hover:text-white" href="#skills">Skills</a>
          <a className="hover:text-white" href="#education">Education</a>
          <a className="hover:text-white" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}