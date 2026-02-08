import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "40px" }}>
        <h1>Welcome to Task Tracker</h1>
        <p>
          This app lets you add tasks, mark them as completed, and filter
          between active and completed tasks.
        </p>
        <p>Use the navigation menu above to go to the Tasks page.</p>
      </main>
    </>
  );
}
