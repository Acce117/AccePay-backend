import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { NotificationsGateway } from "../gateways/notifications.gateway";
import { Inject } from "@nestjs/common";

export const NOTIFICATION_PROCESSOR_QUEUE_NAME = 'notifications'

@Processor(NOTIFICATION_PROCESSOR_QUEUE_NAME)
export class NotificationsConsumer extends WorkerHost {
    @Inject(NotificationsGateway) gateway: NotificationsGateway;

    process(job: Job<{ user_id: string, topic: string, message: string }>, token?: string): Promise<any> {
        return this.gateway.emitNotification(job.data.user_id, {
            topic: job.data.topic,
            message: job.data.message,
        })
    }
}
