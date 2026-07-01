import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@seusite.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Por favor, preencha todos os campos.");
      return;
    }

    if (login(email, password)) {
      setLocation("/");
    } else {
      setError("Email ou senha inválidos.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img src="/manus-storage/siteforge-logo_92d097a5.png" alt="SiteForge" className="h-12 w-12" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">SiteForge</h1>
          <p className="text-foreground/60 mt-2">Faça login para continuar</p>
        </div>

        <Card className="card-premium p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="••••••••"
              />
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white btn-premium">
              Entrar
            </Button>
          </form>

          <div className="border-t border-border/50 pt-4">
            <p className="text-sm text-foreground/60 text-center">
              Não tem uma conta?{" "}
              <button
                onClick={() => setLocation("/register")}
                className="text-primary hover:text-primary/80 font-medium"
              >
                Cadastre-se
              </button>
            </p>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg text-xs text-foreground/60 space-y-2">
            <p className="font-medium text-foreground">Credenciais de teste (Admin):</p>
            <div className="space-y-1">
              <p>Email: admin@seusite.com</p>
              <p>Senha: admin123</p>
            </div>
            <div className="border-t border-blue-200 pt-2 mt-2 space-y-1">
              <p>Email: pradoarthhenrique@gmail.com</p>
              <p>Senha: arthdavi</p>
            </div>
          </div>
        </Card>

        <div className="mt-6 text-center">
          <Button variant="ghost" onClick={() => setLocation("/")} className="text-primary">
            ← Voltar para início
          </Button>
        </div>
      </div>
    </div>
  );
}
