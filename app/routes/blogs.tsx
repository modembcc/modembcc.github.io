import { Link } from "react-router";

import { blogs } from "../lib/blogs";

export default function Blogs() {
  return (
    <div className="min-h-[calc(100vh-72px)] p-6 animate-[reveal_0.8s_ease_forwards]">
      <h1 className="text-5xl font-bold mb-10">Blogs</h1>

      <div className="flex flex-col gap-6 max-w-3xl">
        {blogs.map((blog) => (
          <Link
            key={blog.slug}
            to={`/blogs/${blog.slug}`}
            className="border rounded-2xl p-6 shadow-sm hover:bg-gray-100 transition"
          >
            <h2 className="text-3xl font-semibold mb-2">{blog.title}</h2>

            {blog.date && (
              <p className="text-gray-500 text-sm mb-3">{blog.date}</p>
            )}

            <p className="text-gray-600">{blog.excerpt}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
