import { Matches } from "class-validator";

export class SearchUseDto {
  @Matches('[a-z0-9\-]+') // comes from class-validator
  keyword: string;
}