import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';
import { Bookmark } from './Schema/bookmarkSchema';

@Injectable()
export class BookmarksService {
  constructor(@InjectModel(Bookmark.name) private bookmarkModel: Model<Bookmark>) {}

  create(dto: CreateBookmarkDto) {
    const newBookmark = new this.bookmarkModel(dto);
    return newBookmark.save();
  }

  findAll() {
    return this.bookmarkModel.find().exec();
  }

  async findOne(id: string) {
    const bookmark = await this.bookmarkModel.findById(id);
    if (!bookmark) throw new NotFoundException('Bookmark not found');

    return bookmark;
  }

  async update(id: string, dto: UpdateBookmarkDto) {
    const bookmark = await this.bookmarkModel.findByIdAndUpdate(id, dto, { new: true });
    if (!bookmark) throw new NotFoundException('Bookmark not found');
    return bookmark;
  }

  async remove(id: string) {
    const bookmark = await this.bookmarkModel.findByIdAndDelete(id);
    if (!bookmark) throw new NotFoundException('Bookmark not found');
    return bookmark;
  }

  async findByUserId(userId: string) {
    return this.bookmarkModel.find({ userId });
  }
}