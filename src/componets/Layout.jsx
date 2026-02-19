import Footer from "./Footer";
import Navbar from "./Navbar";

function Layout({ children, currentPage, onNavigate }) {
  return (
    <div className="app-shell">
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
