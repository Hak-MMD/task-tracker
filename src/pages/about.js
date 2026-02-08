import Navbar from "../components/Navbar";

export default function About() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "40px" }}>
        <h1>About</h1>
        <p>
          Task Tracker is a small demo application built with React and Next.js
          to show how components, props, state, event handling, and conditional
          rendering work. By Mykhaylo Maslyuk.
        </p>
      </main>
    </>
  );
}
