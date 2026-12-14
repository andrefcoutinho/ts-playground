import { OrderList } from './OrderList';

const lista = new OrderList('ana');
lista.add({ id: 1042, total: 59.8, status: 'NEW' });
lista.add({ id: 1043, total: 19.9, status: 'PAID' });

console.log(`${lista.owner}: ${lista.total().toFixed(2)} EUR`);
console.log(lista.count);
