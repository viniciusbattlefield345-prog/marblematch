import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import DeleteButton from "@/components/DeleteButton";

async function getUserScraps(userId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("scraps")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

export default async function DashboardPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return <p>Faça login</p>;

  const scraps = await getUserScraps(user.id);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Meus Retalhos</h1>
        <Link href="/dashboard/scraps/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Novo Retalho
        </Link>
      </div>
      {scraps.length === 0 ? (
        <p>Você ainda não cadastrou nenhum retalho.</p>
      ) : (
        <div className="grid gap-4">
          {scraps.map((scrap) => (
            <div key={scrap.id} className="border p-4 rounded flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{scrap.title}</h3>
                <p className="text-sm">R$ {scrap.price} - {scrap.location}</p>
                <span className={`text-xs ${scrap.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                  {scrap.status === 'active' ? 'Ativo' : 'Inativo'}
                </span>
              </div>
              <div className="space-x-2">
                <Link href={`/dashboard/scraps/${scrap.id}/edit`} className="text-blue-600">Editar</Link>
                <DeleteButton scrapId={scrap.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}