import { Body, Controller, Delete, Inject, Post, UseGuards, UseInterceptors, ValidationPipe } from "@nestjs/common";
import { SiteService } from "../services/site.service";
import { JWT } from "src/common/decorators/jwt.decorator";
import { UserDto } from "src/users/dto/user.dto";
import { BlackListService } from "../services/blacklist.service";
import { TransactionHandlerType } from "src/common/utils/transactionHandler";
import { Public } from "src/common/decorators/isPublic.decorator";
import { JsonWebTokenError } from "jsonwebtoken";

@Controller()
export class SiteController {
    @Inject() private readonly blackListService: BlackListService;
    @Inject("transaction-handler") transactionHandler: TransactionHandlerType;

    constructor(private readonly siteService: SiteService) { }

    @Post("/login")
    @Public()
    async login(
        @Body(new ValidationPipe({ groups: ["login"] }))
        credentials: UserDto,
    ) {
        try {
            return this.siteService.login(credentials);
        } catch (err) {
            return err;
        }
    }

    @Delete("/log_out")
    logOut(@JWT() jwt: string) {
        this.blackListService.blackListJwt(jwt);

        return true;
    }

    @Post('/valid_token')
    @Public()
    isJWTValid(@Body('jwt') jwt: string) {
        try {
            this.siteService.isJWTValid(jwt);
            return true;
        } catch (err) {
            if(err instanceof JsonWebTokenError) return false;
            else return err;
        }
    }
}
