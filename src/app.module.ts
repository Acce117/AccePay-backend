import { Module } from "@nestjs/common";
import { SiteModule } from "./site/site.module";
import { CommonModule } from "./common/common.module";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { mongooseConfig } from "./config/database.config";
import { UsersModule } from "./users/users.module";
import { RouterModule } from "@nestjs/core";
import { routes } from "./routes/routes";
import { ThrottlerModule } from "@nestjs/throttler";
import { BullModule } from "@nestjs/bullmq";
import { throttlerConfig } from "./config/throttler.config";
import { JwtModule } from "@nestjs/jwt";
import { CacheModule } from "@nestjs/cache-manager";
import cacheConfig from "./config/cache.config";
import bullMqConfig from "./config/bullMQ.config";
import { MongooseModule } from "@nestjs/mongoose";
import { PayRequestsModule } from './pay_requests/pay_requests.module';
import { NotificationsModule } from './notifications/notifications.module';
import { BalanceModule } from './balance/balance.module';


@Module({
    imports: [
        //config modules
        ConfigModule.forRoot(),
        CacheModule.register(cacheConfig),
        ThrottlerModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: throttlerConfig,
            inject: [ConfigService],
        }),
        BullModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: bullMqConfig,
            inject: [ConfigService], 
        }),
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: mongooseConfig,
            inject: [ConfigService],
        }),
        JwtModule,
        RouterModule.register(routes),

        //project modules
        CommonModule,
        SiteModule,
        UsersModule,
        PayRequestsModule,
        BalanceModule,
        NotificationsModule,
    ],
})
export class AppModule {}
