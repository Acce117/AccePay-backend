import { CrudBaseService } from 'src/common/services/service';
import { Balance, BalanceDocument } from './schema/balance.schema';

export class BalanceService extends CrudBaseService<BalanceDocument>({
    model: Balance
}) {
    async discount(amount, session) {
        const account = await this.getOne({ account_name: 'enterprise_account'}, {});
        account.balance -= amount;
        
        return account.save({
            session
        });
    }

    async getBalance() {
        let balance = 0;
        
        const result = await this.getOne({ account_name: 'enterprise_account'}, {});

        balance += result.balance;
        
        return balance;
    }
}
