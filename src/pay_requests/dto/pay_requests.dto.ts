import { IsMongoId, IsOptional, IsPositive, IsString } from "class-validator";

export class PayRequestDto {
    @IsPositive({ groups: ['create', 'update'] })
    @IsOptional({ groups: ['update'] })
    amount: number;

    @IsString({ groups: ['create', 'update'] })
    @IsOptional({ groups: ['update'] })
    method: string;

    @IsMongoId({ groups: ['create'] })
    user: string;
}
