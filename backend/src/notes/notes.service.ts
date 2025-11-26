import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Note } from './entities/note.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class NotesService {
  constructor(@InjectRepository(Note) private repo: Repository<Note>) {}

  async findAllForUser(userId: number) {
    return this.repo.find({ where: { user: { id: userId } } });
  }

  async createForUser(userId: number, title: string, content: string) {
    const note = this.repo.create({ title, content, user: { id: userId } as any });
    return this.repo.save(note);
  }

  async update(noteId: number, userId: number, updates: Partial<Note>) {
    const note = await this.repo.findOne({ where: { id: noteId, user: { id: userId } as any } });
    if (!note) throw new NotFoundException('Note not found');
    Object.assign(note, updates);
    return this.repo.save(note);
  }

  async remove(noteId: number, userId: number) {
    const note = await this.repo.findOne({ where: { id: noteId, user: { id: userId } as any } });
    if (!note) throw new NotFoundException('Note not found');
    return this.repo.remove(note);
  }
}
