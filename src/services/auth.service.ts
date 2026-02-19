// import api from "@/lib/axios";
import { AuthResponse } from "@/types/auth.types";
import { ApiResponse } from "@/types/api.types";
import { api } from "@/lib/api";
import {CreateUserRequest, LoginRequest, VerifyRequest} from "@/lib/auth.schema";

export const AuthService = {

    login: async (payload: LoginRequest): Promise<ApiResponse<AuthResponse>> => {
        console.log("Login: ", payload)
        const response = await api.post<ApiResponse<AuthResponse>>(
            "/auth/login",
            payload
        );
        return response.data;
    },

    register: async (payload: CreateUserRequest): Promise<ApiResponse<AuthResponse>> => {
        console.log("Register: ", payload)
        const response = await api.post<ApiResponse<AuthResponse>>(
            "/auth/register",
            payload
        );
        return response.data;
    },

    verifyMfa: async (payload: VerifyRequest): Promise<AuthResponse> => {
        console.log("Verify: ", payload)
        const { data } = await api.post<AuthResponse>(
            "/auth/verify",
            payload
        );

        return data;
    },

    // me: async (): Promise<ApiResponse<UserResponse>> => {
    //     const response = await api.get<ApiResponse<UserResponse>>(
    //         "/user/me"
    //     );
    //
    //     return response.data;
    // },

    logout: async (): Promise<void> => {
        await api.post("/auth/logout");
    },
};
