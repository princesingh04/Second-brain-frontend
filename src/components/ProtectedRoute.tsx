import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { Landing } from "../pages/Landing";

interface ProtectedRouteProps {
    children: React.ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Landing />;
    }

    return <>{children}</>;
}
