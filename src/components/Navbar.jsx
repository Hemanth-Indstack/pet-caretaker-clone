import React from "react";

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-xl font-bold tracking-wide">
          Pet-Caretaker
        </div>

        <nav className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-wide">
          <button onClick={() => scrollTo("hero")}>Dogs</button>
          <button onClick={() => scrollTo("about")}>About</button>
          <button onClick={() => scrollTo("services")}>Services</button>
          <button onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
      </div>
    </header>
  );
}
