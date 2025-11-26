import { NotesService } from './notes.service';
export declare class NotesController {
    private notesService;
    constructor(notesService: NotesService);
    list(req: any): Promise<import("./entities/note.entity").Note[]>;
    create(req: any, body: {
        title: string;
        content: string;
    }): Promise<import("./entities/note.entity").Note>;
    update(req: any, id: number, body: any): Promise<import("./entities/note.entity").Note>;
    remove(req: any, id: number): Promise<import("./entities/note.entity").Note>;
}
