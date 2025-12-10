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
    id: "beginner-guide-react-context",
    title: "A Beginner’s Guide to React Context",
    date: "2025-12-10",
    imageUrl: "/images/React.webp",
    author: "Dusan",
    summary: "Tips on how and when to use React Context",
    sections: [
      {
        title: "Why React Context Exists",
        description:
          "In React, the most basic way to share data is through props. But as your app grows, passing props down multiple levels quickly becomes messy — a problem known as prop drilling. React Context, introduced in React v16.3, solves this by allowing you to make data globally available to any component, no matter how deeply nested.",
      },
      {
        title: "How to Set It Up",
        code: `// theme.context.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};`,
      },
      {
        title: "Provide Context",
        description:
          "Wrap your app (or the part that needs access) with ThemeProvider.",
        code: `// main.tsx or App.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "./theme.context";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);`,
      },
      {
        title: "Consume Context",
        description:
          "Now any component inside ThemeProvider can use useTheme().",
        code: `// ThemeToggleButton.tsx
import { useTheme } from "./theme.context";

export const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-md border mt-4"
    >
      Current theme: {theme} (click to toggle)
    </button>
  );
};`,
      },
    ],
  },
];
