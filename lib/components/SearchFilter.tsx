"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

// Client Component - demonstrates interactivity
export default function SearchFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const handleSearch = (value: string) => {
    setSearch(value);
    startTransition(() => {
      if (value) {
        router.push(`/?search=${encodeURIComponent(value)}`);
      } else {
        router.push("/");
      }
    });
  };

  return (
    <div className="mb-6 relative">
      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {isPending && <p className="text-sm text-slate-500 absolute top-full mt-1">Searching...</p>}
    </div>
  );
}
