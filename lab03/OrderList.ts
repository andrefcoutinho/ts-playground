import type { Order } from '../lab02/order';

export class OrderList {
  private orders: Order[] = [];

  constructor(readonly owner: string) {}

  add(order: Order): void {
    this.orders.push(order);
  }

  total(): number {
    return this.orders.reduce((sum, order) => sum + order.total, 0);
  }

  get count(): number {
    return this.orders.length;
  }
}
