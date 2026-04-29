import { useState, useEffect, useRef } from "react";

type Post = Readonly<{ id: number; userId: number; title: string; body: string }>;
type Comment = Readonly<{ id: number; postId: number; name: string; email: string; body: string }>;

export function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const commentsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!selectedPost) return;

    const controller = new AbortController();

    fetch(`https://jsonplaceholder.typicode.com/posts/${selectedPost.id}/comments`, {
      signal: controller.signal,
    })
      .then(res => res.json())
      .then(data => {
        setComments(data);
        commentsRef.current?.scrollIntoView({ behavior: "smooth" });
      })
      .catch(err => {
        if (err.name !== "AbortError") throw err;
      });

    return () => controller.abort();
  }, [selectedPost]);

  if (loading) return <p className="text-slate-300">Loading…</p>;

  return (
    <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="rounded-[1.75rem] border border-slate-700/80 bg-slate-900/80 p-4 shadow-xl shadow-slate-950/20">
        <h2 className="mb-4 text-lg font-semibold text-slate-100">Posts</h2>
        <ul className="space-y-3">
          {posts.map(p => (
            <li
              key={p.id}
              className="rounded-3xl border border-slate-700 bg-slate-950/95 px-4 py-3 text-sm text-slate-200 transition hover:-translate-y-0.5 hover:bg-slate-900 hover:shadow-lg hover:shadow-slate-950/20"
              onClick={() => setSelectedPost(p)}
            >
              <span className="block text-xs text-slate-400">By User {p.userId}</span>
              <span className="block font-medium text-slate-100">{p.title}</span>
              <span className="block font-medium text-slate-100">{p.body}</span>
            </li>
          ))}
        </ul>
      </aside>

      <section className="space-y-6">
        {selectedPost ? (
          <div className="rounded-[2rem] border border-slate-700/90 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/30">
            <div className="mb-6 rounded-[1.75rem] border border-sky-500/10 bg-slate-950/95 p-6 text-slate-100 shadow-inner shadow-slate-950/10">
              <p className="text-xs uppercase tracking-[0.32em] text-sky-300/80">Selected post</p>
              <h3 className="mt-3 text-3xl font-semibold text-white">{selectedPost.title}</h3>
              <p className="mt-4 max-w-3xl leading-7 text-slate-300">{selectedPost.body}</p>
            </div>

            <div ref={commentsRef} className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
                <span className="rounded-full bg-slate-800/90 px-3 py-1 uppercase tracking-[0.2em] text-sky-300/90">Comments</span>
                <span className="text-slate-400">{comments.length} replies</span>
              </div>

              <ul className="flex flex-col gap-4">
                {comments.map((c, index) => (
                  <li
                    key={c.id}
                    className={`max-w-[92%] rounded-[2rem] border border-slate-700/90 px-5 py-4 shadow-xl shadow-slate-950/10 ${
                      index % 2 === 0
                        ? "self-start bg-slate-900 text-slate-100"
                        : "self-end bg-slate-800 text-slate-100"
                    }`}
                  >
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
                      <span className="font-semibold text-slate-100">{c.name}</span>
                      <span className="rounded-full bg-slate-700/70 px-2 py-0.5 text-xs text-slate-300">{c.email}</span>
                    </div>
                    <p className="text-slate-200 leading-7">{c.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="rounded-[2rem] border border-dashed border-slate-600/80 bg-slate-950/90 p-10 text-slate-400">
            <p className="text-lg font-medium text-slate-200">Select a post to see the content and comments.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default PostsList;
