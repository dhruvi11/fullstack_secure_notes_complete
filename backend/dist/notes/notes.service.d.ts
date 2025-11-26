import { Repository } from 'typeorm';
import { Note } from './entities/note.entity';
export declare class NotesService {
    private repo;
    constructor(repo: Repository<Note>);
    findAllForUser(userId: number): Promise<Note[]>;
    createForUser(userId: number, title: string, content: string): Promise<Note>;
    update(noteId: number, userId: number, updates: Partial<Note>): Promise<Note>;
    remove(noteId: number, userId: number): Promise<Note>;
}
