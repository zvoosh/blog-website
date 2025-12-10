// src/data/blogs.ts

export type BlogArticle = {
  title: string;
  description?: string;
  code?: string;
};

export type Blog = {
  id: string;
  title: string;
  date: string;
  author: string;
  summary: string;
  imageUrl?: string;
  sections: BlogArticle[];
};

export const blogs: Blog[] = [
  {
    id: "react-query-cached-data",
    title: "Managing Cached data with React Query",
    date: "2025-12-09",
    author: "Dusan",
    summary: "Tips how to utilize React Query",
    sections: [
      {
        title: "Install React Query",
        description: "First, add the library to your project:",
        code: `npm install @tanstack/react-query`,
      },
      {
        title: "Create a QueryClient",
        description:
          "Second, create the QueryClient as the central cache manager.",
        code: `// queryClient.ts
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // data is fresh for 5 minutes
      refetchOnWindowFocus: false, // don’t refetch when switching tabs
    },
  },
});
`,
      },
      {
        title: "Wrap Your App with QueryClientProvider",
        code: `// main.tsx or App.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./queryClient";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
`,
      },
      {
        title: "Use useQuery with Consistent Keys",
        description:
          "If multiple components use the same queryKey, React Query will serve them from cache.",
        code: `import { useQuery } from "@tanstack/react-query";

const fetchUsers = async () => {
  const res = await fetch("/api/users");
  return res.json();
};

export function Users() {
  const { data, isLoading } = useQuery({
    queryKey: ["users"],   // 👈 consistent key
    queryFn: fetchUsers,
  });

  if (isLoading) return <p>Loading...</p>;
  return <ul>{data.map((u: any) => <li key={u.id}>{u.name}</li>)}</ul>;
}
`,
      },
      {
        title: "Access Cached Data Directly",
        description:
          "Sometimes you don’t want to refetch at all — you just want to read from the cache.",
        code: `import { useQueryClient } from "@tanstack/react-query";

function CachedUsers() {
  const queryClient = useQueryClient();
  const users = queryClient.getQueryData(["users"]); // 👈 read from cache

  return (
    <ul>
      {users?.map((u: any) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        title: "Conclusion",
        description:
          "With this setup, you can confidently use React Query to manage server state without redundant API calls.",
      },
    ],
  },
  {
    id: "when-how-react-context",
    title: "When and how to use React context",
    date: "2025-12-10",
    imageUrl: "/images/React.webp",
    author: "Dusan",
    summary: "Tips on how and when to use React Context",
    sections: [],
  },
];
