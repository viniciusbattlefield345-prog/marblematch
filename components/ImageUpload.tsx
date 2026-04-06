"use client";
import { useState } from "react";

export default function ImageUpload({ onFileSelected }: { onFileSelected: (file: File) => void }) {
  const [preview, setPreview] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelected(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium">Foto do retalho</label>
      <input type="file" accept="image/*" onChange={handleChange} required />
      {preview && <img src={preview} alt="Preview" className="mt-2 w-32 h-32 object-cover rounded" />}
    </div>
  );
}