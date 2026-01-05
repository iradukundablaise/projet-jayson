import Link from "next/link";
import React from "react";

interface NavbarProps {
  page: string;
}

const Navbar: React.FC<NavbarProps> = ({ page }) => {
  return (
    <header className="flex justify-between items-center pb-4 mb-8">
      <h1 className="text-4xl font-bold">
        <Link href="/">Trinity</Link>
      </h1>
      <nav className="flex space-x-8 text-lg">
        <button
          className={`${
            page === "dashboard"
              ? "text-emerald-400 border-b-2 border-emerald-400 font-bold"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Link href="/dashboard">Dashboard</Link>
        </button>

        <button
          className={`${
            page === "time-manager"
              ? "text-emerald-400 border-b-2 border-emerald-400 font-bold"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Link href="/time-manager">Time manager</Link>
        </button>

        <button
          className={`${
            page === "profil"
              ? "text-emerald-400 border-b-2 border-emerald-400 font-bold"
              : "text-gray-400 hover:text-white"
          }`}
        >
          Profil
        </button>

        <button className="text-red-400 hover:text-red-500">
          Déconnexion
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
