export interface AppError {
    code: string;
    message?: string;
    details?: any;
}

export interface ApiResponse<T> {
    success: boolean;
    error?: AppError;
    data?: T;
}
