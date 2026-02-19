/**
 * Generic API Response Wrapper
 * Matches Spring Boot ApiResponse<T>
 */
export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message: string;
    status: number;
    timestamp: string;
}

/**
 * Standard API Error Format
 */
export interface ApiError {
    message: string;
    status: number;
    timestamp: string;
    path?: string;
}
