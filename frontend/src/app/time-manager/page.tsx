import Navbar from "@/components/Navbar";
import Time from "@/components/Time";
import type { Metadata } from "next";

export default function TimeManagerPage() {
  return (
    <div className="p-6 min-h-screen font-sans">
      <Navbar page="time-manager" />
      <div className="bg-trinity-secondary m-15 p-5">
      <p>Veuillez entrer vos heures de présences de cette semaine.</p>
      <div className="flex justify-center text-center">
        <Time date="Lundi" />
        <Time date="Mardi" />
        <Time date="Mercredi" />
        <Time date="Jeudi" />
        <Time date="Vendredi" />
        <Time date="Samedi" />
        <Time date="Dimanche" />
      </div>
      </div>
      <div className="flex justify-end mx-15">
        <button className="btn bg-trinity-button rounded-lg">Valider</button>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Trinity | Gestion du temps de travail",
  description: "Page de gestion d'heures travaillées.",
};
