import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="shell">
      <section className="card" aria-labelledby="page-title">
        <div className="status" aria-label="Deployment status">
          <span className="status-dot" />
          Ready
        </div>
        <h1 id="page-title">Faris Test</h1>
        <p>The app is running successfully.</p>
      </section>
    </main>
  );
}
