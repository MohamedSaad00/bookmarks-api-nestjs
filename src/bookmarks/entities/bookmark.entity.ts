import { IsString } from "class-validator";

export class Bookmark {
  @IsString()
  title: string;
  @IsString()
  url: string;
  @IsString()
  userId: string;
}
