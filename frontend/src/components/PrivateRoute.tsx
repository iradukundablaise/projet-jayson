"use client";

import { useAuth } from '@/context/AuthContext'; 
import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface PrivateRouteProps {
    children: ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
    const { isAuthenticated, token } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // Rediriger si non authentifié et qu'il n'y a pas de token en cours de chargement
        if (token === null && typeof window !== 'undefined' && !localStorage.getItem('authToken')) {
            router.replace('/'); 
        }
    }, [isAuthenticated, token, router]);

    // Afficher un écran de chargement ou le contenu si authentifié
    if (!isAuthenticated) {
        // Afficher un écran minimal pendant la redirection
        return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Chargement et vérification de la session...</div>; 
    }

    return <>{children}</>;
};

export default PrivateRoute;