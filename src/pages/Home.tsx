import React from "react";
import BlogList from "../components/BlogList";

const Home: React.FC = () => (
  <div className="w-full h-full flex justify-center px-4 py-5 pt-35">
    <main className="w-[1400px] h-fit pb-5 space-y-[80px]">
      <BlogList />
    </main>
  </div>
);

export default Home;
