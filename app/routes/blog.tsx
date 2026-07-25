import { Link, useParams } from "react-router";
import { marked } from "marked";

import { getBlogBySlug } from "../lib/blogs";

export default function Blog() {
  const { slug } = useParams();
  const blog = slug ? getBlogBySlug(slug) : undefined;

  if (!blog) {
    return (
      <div className="min-h-[calc(100vh-72px)] p-6">
        <p className="text-xl mb-4">Blog post not found.</p>

        <Link to="/blogs" className="text-blue-600 hover:underline">
          ← Back to blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-72px)] p-6 max-w-3xl mx-auto animate-[reveal_0.8s_ease_forwards]">
      <Link to="/blogs" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to blogs
      </Link>

      <h1 className="text-5xl font-bold mb-2">{blog.title}</h1>

      {blog.date && <p className="text-gray-500 mb-8">{blog.date}</p>}

      <div
        className="[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mb-3 [&_p]:mb-4 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_a]:text-blue-600 [&_a]:hover:underline"
        dangerouslySetInnerHTML={{ __html: marked.parse(blog.content) }}
      />
    </div>
  );
}
