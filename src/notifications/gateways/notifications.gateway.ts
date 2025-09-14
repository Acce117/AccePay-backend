import { Inject } from '@nestjs/common';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { NotificationService } from '../services/notifications.service';
import { TransactionHandlerType } from 'src/common/utils/transactionHandler';

@WebSocketGateway({
  cors: {
    origin: '*'
  }
})
export class NotificationsGateway {
  userIdSocketMap = new Map<string, string>();
  @Inject(NotificationService) notificationService: NotificationService;
  @Inject('transaction-handler') transactionHandler: TransactionHandlerType;

  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    client.join(client.handshake.auth.userId);
  }

  emitNotification(user_id: string, data: { topic: string; message: string }) {
    return this.transactionHandler.handle((session) => {
      this.notificationService.create({ user: user_id, ...data, state: 'unread' }, session);
      this.server.to(user_id).emit('notification', data);
    })
  }
}
