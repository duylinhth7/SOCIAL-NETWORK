import { IsArray, IsOptional, IsString } from "class-validator";

export class CreateRoomChatDto {

    @IsArray()
    userIds: string[];

    @IsString()
    typeRoom: string;

    @IsOptional()
    @IsString()
    title?: string;
}
