"use client";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function DeleteButton({ scrapId }: { scrapId: string }) {
  const router = useRouter();
  const supabase = createClient();

  const handleDelete = async () => {
    if (!confirm("Excluir este retalho?")) return;
    await supabase.from("scraps").delete().eq("id", scrapId);
    router.refresh();
  };

  return (
    <button onClick={handleDelete} className="text-red-600 hover:underline">Excluir</button>
  );
}