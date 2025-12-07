import React from "react";
import Link from "next/link";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Welcome to Sales Dashboard</h1>
      <Link href="/dashboard">
        <a className="px-6 py-3 bg-blue-500 text-white rounded shadow">
          Go to Dashboard
        </a>
      </Link>
    </div>
  );
};

export default Home;
