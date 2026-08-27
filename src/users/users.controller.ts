import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { BookmarksService } from '../bookmarks/bookmarks.service';
  
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly bookmarksService: BookmarksService,
  ) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  @Get(':id/bookmarks')
  getUserBookmarks(@Param('id') id: string) {
    return this.bookmarksService.findByUserId(id);
  }
}
