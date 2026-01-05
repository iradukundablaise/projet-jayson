"use client";

import React, { useState } from "react";

import { useAuth } from "@/context/AuthContext";

const Login: React.FC = () => {
  // 💡 UTILISATION DU CONTEXTE : Récupérer la fonction 'login'
  const { login } = useAuth();

  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const API_ENDPOINT = "http://localhost:5000/api/auth/login";

    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // 🚀 SIMPLIFICATION : Appeler la fonction login du contexte
        // qui va stocker le token et faire le router.push('/dashboard')
        login(data.token);
      } else {
        const errorMessage = data.error || "Identifiants invalides.";
        setError(errorMessage);
      }
    } catch (err) {
      setError("Erreur réseau ou problème de serveur.");
      console.error("Erreur de connexion:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // ... (votre JSX de formulaire inchangé)
    <div className="p-8 rounded-lg shadow-lg w-72 text-center bg-trinity-secondary">
      <h2 className="text-lg font-light mb-6 opacity-80">Se connecter pour entrer</h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Champ identifiant */}
        <input
          type="text"
          placeholder="identifiant"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={isLoading}
          className="w-full p-3 rounded bg-gray-700 text-white text-base placeholder-gray-400 focus:outline-none"
          required
        />

        {/* Champ mot de passe */}
        <input
          type="password"
          placeholder="mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          className="w-full p-3 rounded bg-gray-700 text-white text-base placeholder-gray-400 focus:outline-none"
          required
        />

        {/* Message d'erreur */}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Bouton de connexion */}
        <button
          type="submit"
          className="w-full p-3 rounded bg-trinity-button text-white text-base hover:bg-green-500 transition-colors"
        >
          {isLoading ? "Connexion en cours..." : "Se connecter"}
        </button>
      </form>
    </div>
  );
};

export default Login;
