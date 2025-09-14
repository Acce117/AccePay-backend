import {
    BadRequestException,
    Inject,
    Injectable,
    UnauthorizedException,
} from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { JwtService } from "@nestjs/jwt";
import { UserService } from "src/users/services/users.service";
import { User } from "src/users/models/user.schema";
import { UserDto } from "src/users/dto/user.dto";
import { plainToInstance } from "class-transformer";
import { UserEntity } from "src/users/entities/user.entity";
import { turnResultToObject } from "src/common/utils/mongoModelToObject";

@Injectable()
export class SiteService {
    @Inject(JwtService) private readonly jwtService: JwtService;
    @Inject(UserService) private readonly userService: UserService;
    
    public async login(credentials: UserDto) {
        const user: User = (
            await this.userService.getAll({
                relations: ['role.permissions'],
                where: {
                    email: credentials.email,
                },
            })
        )[0];
        
        if (!user) throw new UnauthorizedException("wrong credentials");
        if (!bcrypt.compareSync(credentials.password, user.password))
            throw new UnauthorizedException("wrong credentials");
        
        return {
            token: this.jwtService.sign({ id_user: user._id }),
            refresh_token: this.jwtService.sign({ id_user: user._id }, { expiresIn: '3h' }),
            user: plainToInstance(UserEntity, turnResultToObject(user)),
        };
    }
    
    // public async signIn(user) {
    //     const newUser: User = await this.userService.create(user);

    //     return {
    //         token: this.jwtService.sign({ id_user: newUser._id }),
    //     };
    // }
    
    // public async forgotPassword(email: string) {
    //     const user: User = await this.userService.getAll({
    //         where: { email },
    //     })[0];

    //     if (!user) throw new BadRequestException();

    //     const token = this.jwtService.sign(
    //         { id_user: user.id_user },
    //         { expiresIn: "1h" },
    //     );

    //     const url =
    //         this.configService.get("FRONT_BASE_URL") + `resetPassword/${token}`;

    //     this.mailerService.sendMail({
    //         to: user.email,
    //         subject: "Resetting password",
    //         from: "app_name", //Change and declare as env var
    //         template: "./email/reset_password",
    //         context: {
    //             url,
    //         },
    //     });
    // }

    isJWTValid(jwt: string) {
        return this.jwtService.verify(jwt);
    }
}
