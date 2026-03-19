import React from "react";
import { useParams, Link } from "react-router-dom";
import { blogs, type BlogArticle } from "../data/blogs";
import { CodeBlock } from "../components/CodeBlock";
// Reusable article block
const ArticleBlock: React.FC<{
  title: string;
  description?: string[];
  code?: string;
}> = ({ title, description, code }) => (
  <article className="mb-12 text-base sm:text-lg lg:text-xl">
    <h2 className="font-semibold text-lg sm:text-xl lg:text-2xl text-center mb-6 sm:mb-10">
      {title}
    </h2>
    <div className="space-y-5">
      {description &&
        description.map((i: string) => (
          <p
            className="mt-3 leading-relaxed text-gray-300"
            style={{ whiteSpace: "pre-line" }}
            dangerouslySetInnerHTML={{ __html: i }}
          />
        ))}
    </div>
    {code && (
      <div className="my-10">
        <CodeBlock code={code} language="tsx" />
      </div>
    )}
  </article>
);
const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blog = blogs.find((b) => b.id === id);

  if (!blog) {
    return (
      <main className="px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-xl sm:text-2xl font-bold">Blog not found</h1>
        <Link to="/" className="text-blue-600 hover:underline mt-4 block">
          Back to Home
        </Link>
      </main>
    );
  }

  return (
    <main className="px-6 lg:px-8 py-6 pt-35 flex justify-center w-full min-h-screen">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <Link
          to="/"
          className="text-blue-300 hover:underline block text-center mb-5"
        >
          ← Back to Home
        </Link>
        {/* Header */}
        <header className="mb-10 text-center">
          {blog.imageUrl && (
            <img
              src={blog.imageUrl}
              alt="thumbnail"
              className="mb-5 sm:mb-12 lg:mb-16"
            />
          )}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
            {blog.title}
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-1">
            {blog.date} • {blog.author}
          </p>
        </header>

        {/* Content */}
        <section className="w-full sm:mt-12 lg:mt-16">
          {blog.sections.map((item: BlogArticle) => {
            if (!item.code) {
              return (
                <ArticleBlock
                  title={item.title}
                  description={item.description}
                />
              );
            }
            if (!item.description) {
              return <ArticleBlock title={item.title} code={item.code} />;
            }
            return (
              <ArticleBlock
                title={item.title}
                description={item.description}
                code={item.code}
              />
            );
          })}
        </section>

        {/* Footer */}
        <footer className="mt-8">
          <Link
            to="/"
            className="text-blue-300 hover:underline block text-center"
          >
            ← Back to Home
          </Link>
        </footer>
      </div>
    </main>
  );
};

export default BlogDetail;
