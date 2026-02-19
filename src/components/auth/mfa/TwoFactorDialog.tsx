"use client";

import { useState } from "react";
import {useAuthStore} from "@/store/auth.store";
import {useRouter} from "next/navigation";


export default function TwoFactorDialog() {
    const router = useRouter();
    const { verifyMfa, mfaEmail, qrCode } = useAuthStore();
    const [code, setCode] = useState("");

    const handleVerify = async () => {
        if (!mfaEmail) return;

        await verifyMfa({ email: mfaEmail, code });
        router.push("/dashboard");
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
            <div className="bg-white p-6 rounded-lg w-96 space-y-4">
                <h2 className="text-lg font-semibold">
                    Two-Factor Authentication
                </h2>

                {qrCode && (
                    <img src={qrCode} alt="QR Code" className="mx-auto" />
                )}

                <input
                    type="text"
                    placeholder="Enter 6-digit code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full border p-2 rounded"
                />

                <button
                    onClick={handleVerify}
                    className="w-full bg-blue-600 text-white p-2 rounded"
                >
                    Verify
                </button>
            </div>
        </div>
    );
}
