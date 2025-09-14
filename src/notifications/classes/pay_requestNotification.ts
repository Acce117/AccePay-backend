import { NotificationEntity } from "./notification.entity";

export class PayRequestNotification extends NotificationEntity {
    
    constructor(topic, amount, state) {
        super(topic);
        this.generateMessage(amount, state);
    }

    protected generateMessage(amount, state) {
        this.message = `Your pay request for an amount of ${amount} was ${state}`;
    }
}