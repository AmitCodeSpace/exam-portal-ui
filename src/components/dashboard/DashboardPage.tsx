"use client";

import {useAuthStore} from "@/store/auth.store";
import { useRouter } from "next/navigation";


export default function DashboardPage() {
    const { logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = async () => {
        const success = await logout();
        if (success) {
            router.replace("/auth/login");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold">Dashboard</h1>

            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
