import { BullRootModuleOptions } from "@nestjs/bullmq";
import { ConfigService } from "@nestjs/config";

const bullMqConfig = (config: ConfigService): BullRootModuleOptions => {
    return {
        connection: {
            host: config.get("REDIS_HOST"),
            port: config.get<number>("REDIS_PORT"),
        },
    };
};

export default bullMqConfig;
