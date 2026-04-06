import { createClient } from "@/lib/supabase/server";
import ScrapCard from "@/components/ScrapCard";
import Filters from "@/components/Filters";

async function getScraps(filters?: { marble_type?: string; location?: string }) {
  const supabase = createClient();
  let query = supabase
    .from("scraps")
    .select("*, profiles(company_name, phone)")
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (filters?.marble_type && filters.marble_type !== "all") {
    query = query.eq("marble_type", filters.marble_type);
  }
  if (filters?.location) {
    query = query.ilike("location", `%${filters.location}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ marble_type?: string; location?: string }>
}) {
  const params = await searchParams;
  const scraps = await getScraps({
    marble_type: params.marble_type,
    location: params.location,
  });

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">
        Retalhos de Mármore disponíveis
      </h1>
      <Filters />
      {scraps.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">
          Nenhum retalho encontrado. Seja o primeiro a anunciar!
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {scraps.map((scrap) => (
            <ScrapCard key={scrap.id} scrap={scrap} />
          ))}
        </div>
      )}
    </div>
  );
}