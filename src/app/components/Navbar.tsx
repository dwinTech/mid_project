"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between">
      <h1 className="font-bold">Midterm Project</h1>
      <div className="space-x-4">
        <Link href="/register">Register</Link>
        <Link href="/">Login</Link>
        <Link href="/profile">Profile</Link>
      </div>
    </nav>
  );
}
