import { Exclude, Transform } from "class-transformer";

export class UserEntity {
    @Transform(({ value })=>value.toString())
    _id: string;

    @Exclude()
    password: string;
}