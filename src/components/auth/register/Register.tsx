"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import TwoFactorDialog from "../mfa/TwoFactorDialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateUserRequest, createUserSchema} from "@/lib/auth.schema";
import { useForm } from "react-hook-form";


export default function RegisterPage() {
    const router = useRouter();
    const { register, isMfaRequired, qrCode } = useAuthStore();

    // const [form, setForm] = useState({
    //     firstName: "",
    //     lastName: "",
    //     email: "",
    //     password: "",
    //     mfaEnabled: false,
    // });
    //
    // const handleRegister = async () => {
    //     const success = await register(form);
    //
    //     if (success) {
    //         router.push("/login");
    //     }
    // };

    const {
        register: formRegister,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<CreateUserRequest>({
        resolver: zodResolver(createUserSchema),
        defaultValues: {
            mfaEnabled: false,
        },
    });

    const onSubmit = async (data: CreateUserRequest) => {
        const success = await register(data);

        if (success) {
            router.push("/auth/login");
        }
    };

    return (
        <div className="max-w-8xl mx-auto mt-20 p-6 border rounded-lg shadow">
            <h1 className="text-2xl font-bold mb-6 text-center">
                Create Account
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* First Name */}
                <div>
                    <input
                        {...formRegister("firstName")}
                        placeholder="First Name"
                        className="w-full border p-2 rounded"
                    />
                    {errors.firstName && (
                        <p className="text-red-500 text-sm">
                            {errors.firstName.message}
                        </p>
                    )}
                </div>

                {/* Last Name */}
                <div>
                    <input
                        {...formRegister("lastName")}
                        placeholder="Last Name"
                        className="w-full border p-2 rounded"
                    />
                    {errors.lastName && (
                        <p className="text-red-500 text-sm">
                            {errors.lastName.message}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <input
                        type="email"
                        {...formRegister("email")}
                        placeholder="Email"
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
                        {...formRegister("password")}
                        placeholder="Password"
                        className="w-full border p-2 rounded"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* MFA */}
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        {...formRegister("mfaEnabled")}
                    />
                    <label>Enable 2FA</label>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {isSubmitting ? "Creating Account..." : "Register"}
                </button>
            </form>

            {isMfaRequired && qrCode && <TwoFactorDialog />}
        </div>
    );
}
