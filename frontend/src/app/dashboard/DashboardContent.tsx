// app/dashboard/DashboardContent.tsx
"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar"
import TeamMemberCard from "@/components/TeamMemberCard";
import { useAuth } from "@/context/AuthContext"; // Nécessaire pour la déconnexion et le token

type Members = {
  id: string;
  username: string;
}

// Composant pour récupérer les données sécurisées (ex: la liste des utilisateurs de votre API)
export default function DashboardContent() {
  const { logout, token } = useAuth();
  const [teamMembers, setTeamMembers] = useState<Members[]>([]);

  useEffect(() => {
    // Cette fonction ferait l'appel à votre API /api/users
    const fetchTeamData = async () => {
      if (!token) return;

      try {
        const response = await fetch("http://localhost:5000/api/users", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`, // Envoyer le token
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();
        if (response.ok) {
          setTeamMembers(data.slice(0, 4)); // Limiter à 4 pour la maquette
        } else {
          // Si le token est invalide/expiré, le backend renvoie 403, on déconnecte.
          logout();
        }
      } catch (error) {
        console.error("Erreur de récupération des données d'équipe:", error);
        // En cas d'erreur réseau, on pourrait déconnecter ou afficher un message
      }
    };

    // Si le token est présent (utilisateur est authentifié), on tente de récupérer les données
    if (token) fetchTeamData();
  }, [token, logout]);

  return (
    <div className="p-6 text-white min-h-screen font-sans">

      <Navbar page="dashboard" logout={logout}/>

      {/* Grille de Contenu (Maquette) */}
      <main className="grid grid-cols-3 gap-6">
        {/* Ligne 1 - Colonne 1 : Quota */}
        <div className="col-span-1 bg-trinity-secondary p-6 rounded-xl shadow-2xl h-48">
          <p className="text-gray-400 text-xl font-semibold">
            Quota d&apos;heures dans un camembert
          </p>
        </div>

        {/* Ligne 1 - Colonne 2 & 3 : Grandes Cartes Vides */}
        <div className="col-span-2 grid grid-cols-2 gap-6">
          <div className="bg-trinity-secondary p-6 rounded-xl shadow-2xl h-48"></div>
          <div className="bg-trinity-secondary p-6 rounded-xl shadow-2xl h-48"></div>
        </div>

        {/* Ligne 2 - Colonne 1 : Grande Carte Vide */}
        <div className="col-span-1 bg-trinity-secondary p-6 rounded-xl shadow-2xl h-96"></div>

        {/* Ligne 2 - Colonnes 2 et 3 : Mon Équipe */}
        <div className="col-span-2 grid grid-cols-2 gap-6">
          {/* Carte "Mon équipe" */}
          <div className="bg-trinity-secondary p-6 rounded-xl shadow-2xl h-96">
            <h3 className="text-2xl font-semibold mb-4">Mon équipe</h3>
            <p className="text-gray-400">Information random</p>
          </div>

          {/* Carte "Membres de mon équipe" */}
          <div className="bg-trinity-secondary p-6 rounded-xl shadow-2xl h-96">
            <h3 className="text-2xl font-semibold mb-4">
              Membres de mon équipe
            </h3>
            <div className="space-y-2 mt-4">
              {teamMembers.length > 0 ? (
                teamMembers.map((member) => (
                  <TeamMemberCard key={member.id} name={member.username} />
                ))
              ) : (
                <p className="text-gray-500">
                  Chargement des membres de l&apos;équipe...
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
