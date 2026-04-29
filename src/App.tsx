import PostsList from "./Component/posts-viewer";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <section className="mb-8 rounded-[2rem] border border-slate-700/70 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-sm">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Post Viewer</h1>
          <p className="mt-3 max-w-2xl text-slate-300">Select a post to view the content and comments in a polished card/chat bubble layout.</p>
        </section>
        <PostsList />
      </main>
    </div>
  );
}

export default App;
