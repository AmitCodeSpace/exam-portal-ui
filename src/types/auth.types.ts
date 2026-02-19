// // src/types/auth.types.ts
//
// // =========================
// // REQUEST TYPES
// // =========================
//
// export interface RegisterRequest {
//     firstName: string;
//     lastName: string;
//     email: string;
//     password: string;
//     mfaEnabled: boolean;
// }
//
// export interface LoginRequest {
//     email: string;
//     password: string;
// }
//
// export interface VerificationRequest {
//     email: string;
//     code: string;
// }
//
// export interface AuthenticationResponse {
//     accessToken: string | null;
//     mfaEnabled: boolean;
//     secretImageUri: string | null;
// }
//
// // =========================
// // RESPONSE TYPES
// // =========================
//
// export interface UserResponse {
//     id: number;
//     email: string;
//     role: string;
// }

export interface AuthResponse {
    accessToken: string | null;
    mfaEnabled: boolean;
    secretImageUri: string | null;
}
