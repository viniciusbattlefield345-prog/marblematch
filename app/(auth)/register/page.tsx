// register/page.tsx
"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { company_name: companyName, phone },
      },
    });
    if (error) alert(error.message);
    else {
      // Criar perfil manualmente via trigger ou diretamente
      await supabase.from("profiles").insert({
        id: data.user?.id,
        company_name: companyName,
        phone,
        email,
      });
      alert("Cadastro realizado! Faça login.");
      router.push("/login");
    }
  };

  return (
    <form onSubmit={handleRegister} className="max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Cadastrar Marmoraria</h1>
      <input type="text" placeholder="Nome da empresa" value={companyName} onChange={e => setCompanyName(e.target.value)} required className="w-full p-2 border rounded" />
      <input type="tel" placeholder="WhatsApp (com DDD)" value={phone} onChange={e => setPhone(e.target.value)} required className="w-full p-2 border rounded" />
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-2 border rounded" />
      <input type="password" placeholder="Senha" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-2 border rounded" />
      <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">Cadastrar</button>
    </form>
  );
}