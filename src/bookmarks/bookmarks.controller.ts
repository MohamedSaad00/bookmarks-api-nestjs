import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  UseGuards,
  Request,
  ForbiddenException,
} from '@nestjs/common';
import { BookmarksService } from './bookmarks.service';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/Schema/userSchema';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('bookmarks')
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}
  @Post()
  create(@Request() req, @Body() createBookmarkDto: CreateBookmarkDto) {
    createBookmarkDto.userId = req.user.userId;
    return this.bookmarksService.create(createBookmarkDto);
  }
  
  @Roles("admin")
  @Get()
  findAll() {
    return this.bookmarksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.bookmarksService.findOne(id);
  }

  @Put(':id')
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateBookmarkDto: UpdateBookmarkDto,
  ) {
    const bookmark = await this.bookmarksService.findOne(id);
    if (bookmark.userId !== req.user.userId && req.user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only modify your own bookmarks');
    }
    return this.bookmarksService.update(id, updateBookmarkDto);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const bookmark = await this.bookmarksService.findOne(id);
    if (bookmark.userId !== req.user.userId && req.user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only delete your own bookmarks');
    }
    return this.bookmarksService.remove(id);
  }
}
