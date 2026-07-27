import { Link } from "react-router";

import { blogs } from "../lib/blogs";

export default function Blogs() {
  return (
    <div className="min-h-[calc(100vh-72px)] p-6 animate-[reveal_0.8s_ease_forwards]">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-bold mb-10 text-center">Blogs</h1>

        <div className="flex flex-col gap-6">
          {blogs.map((blog) => (
            <Link
              key={blog.slug}
              to={`/blogs/${blog.slug}`}
              className="border rounded-2xl p-6 shadow-sm hover:bg-gray-100 transition"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-semibold truncate min-w-0">
                  {blog.title}
                </h2>

                {blog.date && (
                  <p className="text-gray-500 text-sm shrink-0">
                    {blog.date}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
