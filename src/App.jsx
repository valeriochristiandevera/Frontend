import { useMemo, useState } from "react";
import "./App.css";
import Layout from "./componets/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import TasksPage from "./pages/TasksPage";
import Contact from "./pages/Contact";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const pageContent = useMemo(() => {
    switch (currentPage) {
      case "about":
        return <About />;
      case "tasks":
        return <TasksPage />;
      case "contact":
        return <Contact />;
      case "home":
      default:
        return <Home />;
    }
  }, [currentPage]);

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {pageContent}
    </Layout>
  );
}

export default App;
