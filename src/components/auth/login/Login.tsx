"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import TwoFactorDialog from "../mfa/TwoFactorDialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {loginSchema, LoginRequest } from "@/lib/auth.schema";

export default function LoginPage() {
    const router = useRouter();
    const { login, isMfaRequired } = useAuthStore();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginRequest>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginRequest) => {
        const success = await login(data);

        if (success) {
            router.push("/dashboard");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded-lg shadow">
            <h1 className="text-2xl font-bold mb-6 text-center">
                Welcome Back
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Email */}
                <div>
                    <input
                        type="email"
                        placeholder="Email"
                        {...register("email")}
                        className="w-full border p-2 rounded"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div>
                    <input
                        type="password"
                        placeholder="Password"
                        {...register("password")}
                        className="w-full border p-2 rounded"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {isSubmitting ? "Signing In..." : "Login"}
                </button>
            </form>

            {/* MFA Dialog */}
            {isMfaRequired && <TwoFactorDialog />}
        </div>
    );
}
