import { ProductFactory } from '../domain/ProductFactory';
import { IPaymentMethod } from '../payments/IPaymentMethod';
import { NotificationService } from './NotificationService';

export class OrderService {
  constructor(
    private paymentMethod: IPaymentMethod,
    private notificationService: NotificationService
  ) {}

  async execute(orderData: any): Promise<void> {
    let total = 0;
    let freight = 0;

for (const item of orderData.items) {
  const productData =
    item.productId === 1
      ? { id: 1, name: 'Livro Físico', price: 50, type: 'physical' }
      : { id: 2, name: 'E-book', price: 30, type: 'digital' };

  const product = ProductFactory.create(productData);

  total += product.price * item.quantity;
  freight += product.calculateFreight();
}


    await this.paymentMethod.process(total + freight);
    await this.notificationService.notify(orderData.customer);
  }
}
