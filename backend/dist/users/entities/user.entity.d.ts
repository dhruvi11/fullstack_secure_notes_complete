export declare class User {
    id: number;
    email: string;
    password: string;
    role: 'user' | 'admin';
    hashedRefreshToken: string | null;
    createdAt: Date;
    updatedAt: Date;
}
