"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function ProfilePage() {
  const [profile, setProfile] = useState<{ id: number; name: string; email: string } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/user/profile`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then(res => setProfile(res.data))
    .catch(err => alert(err.response?.data?.message || "Error fetching profile"));
  }, []);

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <Link href="/profile/change-password" className="text-blue-500 mt-4 inline-block">
        Change Password
      </Link>
    </div>
  );
}
