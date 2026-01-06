import { Request, Response } from 'express';
import { OrderService } from '../services/OrderService';
import { CreditCardPayment } from '../payments/CreditCardPayment';
import { EtherealMailProvider } from '../providers/EtherealMailProvider';
import { NotificationService } from '../services/NotificationService';

export class OrderController {
  async create(req: Request, res: Response): Promise<Response> {
    const payment = new CreditCardPayment();
    const mailProvider = new EtherealMailProvider();
    const notification = new NotificationService(mailProvider);

    const orderService = new OrderService(payment, notification);

    await orderService.execute(req.body);

    return res.status(201).json({ message: 'Pedido criado' });
  }
}
