import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          🪨 MarbleMatch
        </Link>
        <div className="space-x-4">
          <Link href="/" className="hover:text-gray-300">Início</Link>
          {user ? (
            <>
              <Link href="/dashboard" className="hover:text-gray-300">Dashboard</Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-gray-300">Entrar</Link>
              <Link href="/register" className="bg-white text-gray-900 px-3 py-1 rounded-md hover:bg-gray-200">Cadastrar Marmoraria</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}