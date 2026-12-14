import type { Order } from '../lab02/order';

const orders: Order[] = [
  { id: 1042, total: 59.8, status: 'NEW' },
  { id: 1043, total: 19.9, status: 'PAID' },
  { id: 1044, total: 39.5, status: 'CANCELLED' },
  { id: 1045, total: 118.5, status: 'PAID' },
  { id: 1046, total: 29.9, status: 'NEW' },
];

const idsPagas = orders.filter((order) => order.status === 'PAID').map((order) => order.id);
console.log('ids pagas:', idsPagas);

const total = orders.reduce((acc, order) => acc + order.total, 0);
console.log('total:', total.toFixed(2));
console.log('total sem toFixed:', total);

const inexistente = orders.find((order) => order.id === 9999);
if (inexistente === undefined) {
  console.log('a encomenda 9999 não existe');
} else {
  console.log('encontrada:', inexistente.total);
}

const haCancelada = orders.some((order) => order.status === 'CANCELLED');
const todasPositivas = orders.every((order) => order.total > 0);
console.log('há encomenda cancelada:', haCancelada);
console.log('todas têm total positivo:', todasPositivas);
