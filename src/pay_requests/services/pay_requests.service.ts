import { CrudBaseService } from 'src/common/services/service';
import { PayRequest } from '../models/pay_request.schema';
import { BadRequestException } from '@nestjs/common';

export class PayRequestsService extends CrudBaseService<PayRequest>({
    model: PayRequest,
}) {
    async updateRequestStatus(request_id, body, session) {
        const request = await this.getById(request_id);

        if (request.status !== 'pendent')
            throw new BadRequestException();

        return this.update(request_id, body, session);
    }

    async getUserPayRequests(user_id, params) {

        let condition = {};
        if (params['where']) {
            const orCondition = this.queryFactory.generateAbsoluteSearchCondition(this.model, params['where']);
            condition = { $and: [ { $or: orCondition }, { user: user_id } ] };
        } else
            condition = { user: user_id }; 

        params.where = condition;

        const data  = await this.getAll(params);
        const count = await this.dataAmount(params);

        return { data, count };
    }
}

