import { Controller, Get, Post, Body, UseGuards, Req, Param, ParseIntPipe, Put, Delete } from '@nestjs/common';
import { NotesService } from './notes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@Req() req: any) {
    const user = req.user;
    return this.notesService.findAllForUser(user.sub);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Req() req: any, @Body() body: { title: string; content: string }) {
    const user = req.user;
    return this.notesService.createForUser(user.sub, body.title, body.content);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Req() req: any, @Param('id', ParseIntPipe) id: number, @Body() body: any) {
    const user = req.user;
    return this.notesService.update(id, user.sub, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Req() req: any, @Param('id', ParseIntPipe) id: number) {
    const user = req.user;
    return this.notesService.remove(id, req.user.sub);
  }
}
