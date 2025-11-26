import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    create(email: string, hashedPassword: string, role?: 'user' | 'admin'): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: number): Promise<User | null>;
    setCurrentRefreshToken(userId: number, hashedRt: string | null): Promise<User>;
}
