export type OrderStatus = 'NEW' | 'PAID' | 'CANCELLED';

export interface Order {
  id: number;
  total: number;
  status: OrderStatus;
  note?: string;
}

export const orders: Order[] = [
  { id: 1042, total: 59.8, status: 'NEW', note: 'entregar de manhã' },
  { id: 1043, total: 19.9, status: 'PAID' },
  { id: 1045, total: 118.5, status: 'NEW' }
];

export function totalDe(orders: Order[]): number {
  return orders.reduce((soma, order) => soma + order.total, 0);
}

const invalida: Order = { id: 1, total: 10, status: 'CANCELLED' };
