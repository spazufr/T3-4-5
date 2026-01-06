import { IMailProvider } from '../providers/IMailProvider';

export class NotificationService {
  constructor(private mailProvider: IMailProvider) {}

  async notify(customer: string): Promise<void> {
    await this.mailProvider.send(
      customer,
      'Pedido realizado',
      'Seu pedido foi processado com sucesso'
    );
  }
}
