function Home() {
  const items = [
    { id: 1, title: "React", desc: "Build interfaces from components." },
    { id: 2, title: "Vite", desc: "Fast local development workflow." },
    { id: 3, title: "JavaScript", desc: "Interactive behavior on the web." },
  ];

  return (
    <section className="panel">
      <h1 className="page-title">Home</h1>
      <p className="page-text">Welcome to your app. This page is now fully wired and ready to extend.</p>
      <div className="grid" style={{ marginTop: "1rem" }}>
        {items.map((item) => (
          <article className="card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Home;
