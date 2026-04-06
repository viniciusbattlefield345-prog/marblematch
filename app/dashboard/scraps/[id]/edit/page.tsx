import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";

async function getScrap(id: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("scraps")
    .select("*, profiles(company_name, phone)")
    .eq("id", id)
    .single();
  if (error || !data) return null;
  return data;
}

export default async function ScrapDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scrap = await getScrap(id);
  if (!scrap) notFound();

  const whatsappLink = `https://wa.me/55${scrap.profiles.phone.replace(/\D/g, '')}?text=Olá! Gostaria de comprar o retalho ${scrap.title} (${scrap.width_cm}x${scrap.height_cm}cm) anunciado no MarbleMatch.`;

  return (
    <div className="max-w-4xl mx-auto">
      <img src={scrap.image_url} alt={scrap.title} className="w-full h-96 object-cover rounded-lg" />
      <h1 className="text-3xl font-bold mt-4">{scrap.title}</h1>
      <p className="text-gray-600 text-lg">{scrap.marble_type}</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div><strong>Dimensões:</strong> {scrap.width_cm} x {scrap.height_cm} cm {scrap.depth_cm && `x ${scrap.depth_cm} cm`}</div>
        <div><strong>Preço:</strong> R$ {scrap.price.toFixed(2)}</div>
        <div><strong>Localização:</strong> {scrap.location}</div>
        <div><strong>Anunciante:</strong> {scrap.profiles.company_name}</div>
      </div>
      {scrap.description && <p className="mt-4 text-gray-700">{scrap.description}</p>}
      <a href={whatsappLink} target="_blank" className="mt-6 inline-block bg-green-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-green-700">
        📲 Falar com vendedor no WhatsApp
      </a>
    </div>
  );
}