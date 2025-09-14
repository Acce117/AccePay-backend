import * as bcrypt from "bcrypt";
import { UserSchema } from "./user.schema";

function hashPassword(password) {
    return bcrypt.hashSync(
        password,
        parseInt(process.env.HASH_SALT),
    );
}

export function userHookFactory() {
    const schema = UserSchema

    schema.pre('save', function () {
        this.password = hashPassword(this.password);
    });

    return schema;
}