import Link from "next/link";

type Scrap = {
  id: string;
  title: string;
  marble_type: string;
  width_cm: number;
  height_cm: number;
  price: number;
  location: string;
  image_url: string;
  profiles: { company_name: string; phone: string };
};

export default function ScrapCard({ scrap }: { scrap: Scrap }) {
  const whatsappLink = `https://wa.me/55${scrap.profiles.phone.replace(/\D/g, '')}?text=Olá! Vi o retalho de ${scrap.title} no MarbleMatch e tenho interesse.`;

  return (
    <div className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition">
      <img src={scrap.image_url} alt={scrap.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-semibold">{scrap.title}</h2>
        <p className="text-gray-600">{scrap.marble_type}</p>
        <p className="text-sm">Dimensões: {scrap.width_cm} x {scrap.height_cm} cm</p>
        <p className="text-lg font-bold text-green-700 mt-1">R$ {scrap.price.toFixed(2)}</p>
        <p className="text-sm text-gray-500">{scrap.location}</p>
        <p className="text-sm text-gray-500">Anunciado por: {scrap.profiles.company_name}</p>
        <div className="mt-3 flex gap-2">
          <Link href={`/scraps/${scrap.id}`} className="text-blue-600 hover:underline text-sm">
            Ver detalhes
          </Link>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
             className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700">
            Contatar
          </a>
        </div>
      </div>
    </div>
  );
}