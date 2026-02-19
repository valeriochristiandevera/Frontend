function Navbar({ currentPage, onNavigate }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "tasks", label: "Tasks" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="navbar">
      <div className="brand">My App</div>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map((link) => (
          <button
            key={link.id}
            className={`nav-btn ${currentPage === link.id ? "active" : ""}`}
            onClick={() => onNavigate(link.id)}
            type="button"
          >
            {link.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
