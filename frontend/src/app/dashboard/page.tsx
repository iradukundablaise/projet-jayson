// app/dashboard/page.tsx
import PrivateRoute from '../../components/PrivateRoute'; 
import DashboardContent from './DashboardContent'; 
import type { Metadata } from "next";

export default function DashboardPage() {
    return (
        // Envelopper le contenu avec PrivateRoute pour garantir la connexion
        <PrivateRoute>
            <DashboardContent /> 
        </PrivateRoute>
    );
}

export const metadata: Metadata = {
  title: "Trinity | Tableau de Bord", 
  description: "Tableau de bord sécurisé de l'application Trinity.",
};