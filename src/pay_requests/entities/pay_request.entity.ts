import { plainToInstance, Transform } from "class-transformer";
import mongoose from "mongoose";
import { UserEntity } from "src/users/entities/user.entity";

export class PayRequestEntity {
    @Transform(({ value }) => {
        if (value instanceof mongoose.Types.ObjectId) 
            return value.toString();
        else return plainToInstance(UserEntity, value);
    })
    user: UserEntity | String;
}