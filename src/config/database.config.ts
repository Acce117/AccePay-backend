import { ConfigService } from "@nestjs/config";

export const mongooseConfig = (configService: ConfigService) => ({
    uri: configService.get<string>("MONGODB_URI"),
    dbName: configService.get<string>("MONGODB_DB_NAME")
});
