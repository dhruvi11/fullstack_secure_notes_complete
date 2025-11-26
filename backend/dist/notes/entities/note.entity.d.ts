import { User } from '../../users/entities/user.entity';
export declare class Note {
    id: number;
    title: string;
    content: string;
    user: User;
    createdAt: Date;
    updatedAt: Date;
}
