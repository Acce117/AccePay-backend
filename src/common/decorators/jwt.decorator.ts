import { createParamDecorator, ExecutionContext } from "@nestjs/common";

export function getJwt(ctx: ExecutionContext): string {
    const request = ctx.switchToHttp().getRequest();
    return request.headers.authorization.split(" ")[1];
}

export function jwtPayload(ctx: ExecutionContext) {
    const jwt = getJwt(ctx);
    const payload = jwt.split('.')[1];
    return JSON.parse(atob(payload));
}
export const JWT = createParamDecorator((data, ctx) => getJwt(ctx));
