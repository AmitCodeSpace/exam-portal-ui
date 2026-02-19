// store/auth.store.ts

"use client";

import { create } from "zustand";
import { AuthResponse } from "@/types/auth.types";
import { AuthService } from "@/services/auth.service";
import {ApiResponse} from "@/types/api.types";
import {CreateUserRequest, LoginRequest, VerifyRequest} from "@/lib/auth.schema";

interface AuthState {
    accessToken: string | null;
    isAuthenticated: boolean;

    isMfaRequired: boolean;
    qrCode: string | null;
    mfaEmail: string | null;

    login: (payload: LoginRequest) => Promise<boolean>;
    register: (payload: CreateUserRequest) => Promise<boolean>;
    verifyMfa: (payload: VerifyRequest) => Promise<void>;
    logout: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set) => ({
    accessToken: null,
    isAuthenticated: false,
    isMfaRequired: false,
    qrCode: null,
    mfaEmail: null,

    login: async (payload: LoginRequest) => {
        const response: ApiResponse<AuthResponse> = await AuthService.login(payload);

        if (response.data.mfaEnabled && !response.data.accessToken) {
            set({
                isMfaRequired: true,
                mfaEmail: payload.email
            });
            return false;
        }

        set({
            accessToken: response.data.accessToken,
            isAuthenticated: true,
        });

        return true;
    },

    register: async (payload: CreateUserRequest) => {
        const response: ApiResponse<AuthResponse> = await AuthService.register(payload);

        if (payload.mfaEnabled && response.data.secretImageUri) {
            set({
                isMfaRequired: true,
                qrCode: response.data.secretImageUri,
                mfaEmail: payload.email,
            });
            return false;
        }

        return true;
    },

    verifyMfa: async (payload) => {
        const response: AuthResponse = await AuthService.verifyMfa(payload);

        set({
            accessToken: response.accessToken,
            isAuthenticated: true,
            isMfaRequired: false,
            qrCode: null,
        });
    },

    logout: async () => {
        await AuthService.logout();

        set({
            accessToken: null,
            isAuthenticated: false,
            isMfaRequired: false,
            qrCode: null,
            mfaEmail: null,
        });

        return true;
    },
}));
