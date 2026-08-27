import { MongooseModule } from '@nestjs/mongoose';
import { BookmarksModule } from './../bookmarks/bookmarks.module';
import { Module, forwardRef } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './Schema/userSchema';

@Module({
  imports: [
    forwardRef(() => BookmarksModule),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
