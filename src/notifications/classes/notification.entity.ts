export abstract class NotificationEntity {
    message: string;

    state: 'read' | 'unread';

    constructor(readonly topic) {}

    protected abstract generateMessage(...args);
}