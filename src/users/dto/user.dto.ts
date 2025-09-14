import { IsArray, IsEmail, IsOptional, IsString } from "class-validator";

export class UserDto {
    @IsString({
        groups: ["create", "update"],
    })
    @IsOptional({ groups: ["update"] })
    name: string;

    @IsString({
        groups: ["create", "update"],
    })
    @IsOptional({ groups: ["update"] })
    last_name: string;

    @IsEmail(
        {},
        {
            groups: ["create", "update", "login"],
        },
    )
    @IsOptional({ groups: ["update"] })
    email: string;

    @IsString({
        groups: ["create", "update", "login"],
    })
    @IsOptional({ groups: ["update"] })
    password: string;

    //TODO handle role schema validation
    @IsString({ groups: ["create", "update"] })
    @IsOptional({ groups: ["create", "update", "sign-in"] })
    role: string;
}
