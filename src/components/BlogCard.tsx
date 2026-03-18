import React from "react";
import { Link } from "react-router-dom";
import type { Blog } from "../data/blogs";

interface Props {
  blog: Blog;
}

const BlogCard: React.FC<Props> = ({ blog }) => (
  <div className="border rounded-lg p-4 sm:p-6 shadow hover:shadow-lg hover:scale-[102%] transition flex flex-col justify-between">
    <div>
      <h2 className="text-lg sm:text-xl font-semibold">{blog.title}</h2>
      <p className="text-gray-400 mt-1 text-xs sm:text-sm">
        {blog.date} • {blog.author}
      </p>
      <p className="mt-2 text-sm sm:text-base">{blog.summary}</p>
    </div>
    <Link
      to={`/blog/${blog.id}`}
      className="text-blue-300 hover:underline mt-4 text-sm sm:text-base"
    >
      Read more →
    </Link>
  </div>
);

export default BlogCard;
