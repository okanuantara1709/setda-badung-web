"use client";

import { useState } from "react";
import { Menu, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

type Props = { onMenuClick: () => void };

export default function AdminTopbar({ onMenuClick }: Props) {
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await signOut({ callbackUrl: "/admin/login" });
  }

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
        aria-label="Buka menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="hidden lg:block" />

      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-50 transition-colors"
      >
        <LogOut className="w-4 h-4" />
        {loggingOut ? "Keluar..." : "Keluar"}
      </button>
    </header>
  );
}
