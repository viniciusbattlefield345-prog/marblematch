"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import ImageUpload from "@/components/ImageUpload";

export default function NewScrapPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    marble_type: "",
    width_cm: "",
    height_cm: "",
    depth_cm: "",
    price: "",
    location: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) return alert("Selecione uma imagem");
    setLoading(true);

    // Upload image
    const fileExt = imageFile.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from("scrap-images")
      .upload(fileName, imageFile);
    if (uploadError) {
      alert("Erro no upload: " + uploadError.message);
      setLoading(false);
      return;
    }
    const { data: { publicUrl } } = supabase.storage
      .from("scrap-images")
      .getPublicUrl(fileName);

    // Insert scrap
    const { error } = await supabase.from("scraps").insert({
      ...form,
      width_cm: parseFloat(form.width_cm),
      height_cm: parseFloat(form.height_cm),
      depth_cm: form.depth_cm ? parseFloat(form.depth_cm) : null,
      price: parseFloat(form.price),
      image_url: publicUrl,
      status: "active",
    });
    if (error) alert("Erro: " + error.message);
    else router.push("/dashboard");
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Cadastrar novo retalho</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Título (ex: Pedaço de Carrara)" required
          className="w-full p-2 border rounded" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        <select required className="w-full p-2 border rounded" value={form.marble_type} onChange={e => setForm({...form, marble_type: e.target.value})}>
          <option value="">Selecione o tipo</option>
          <option>Branco Carrara</option><option>Nero Marquina</option><option>Travertino</option>
          <option>Marrom Imperial</option><option>Verde Ubatuba</option><option>Rosa Português</option><option>Outro</option>
        </select>
        <div className="grid grid-cols-3 gap-2">
          <input type="number" step="0.1" placeholder="Largura (cm)" required
            className="p-2 border rounded" value={form.width_cm} onChange={e => setForm({...form, width_cm: e.target.value})} />
          <input type="number" step="0.1" placeholder="Altura (cm)" required
            className="p-2 border rounded" value={form.height_cm} onChange={e => setForm({...form, height_cm: e.target.value})} />
          <input type="number" step="0.1" placeholder="Espessura (cm) (opcional)"
            className="p-2 border rounded" value={form.depth_cm} onChange={e => setForm({...form, depth_cm: e.target.value})} />
        </div>
        <input type="number" step="0.01" placeholder="Preço (R$)" required
          className="w-full p-2 border rounded" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
        <input type="text" placeholder="Localização (ex: São Paulo - SP)" required
          className="w-full p-2 border rounded" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
        <textarea placeholder="Descrição (opcional)" className="w-full p-2 border rounded"
          value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        <ImageUpload onFileSelected={setImageFile} />
        <button type="submit" disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400">
          {loading ? "Cadastrando..." : "Cadastrar Retalho"}
        </button>
      </form>
    </div>
  );
}