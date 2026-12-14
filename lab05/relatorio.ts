// Lab 05 · Projeto entregue: compila com "strict": false... e rebenta a correr.
//   npx tsc --noEmit -p lab05     -> sem erros (por enquanto)
//   npx tsx lab05/relatorio.ts    -> TypeError a meio

import ambiente from './dados/ambiente.json';

interface Order {
  id: number;
  total: number;
  status: 'NEW' | 'PAID' | 'CANCELLED';
  note?: string;
}

const orders: Order[] = [
  { id: 1042, total: 59.8, status: 'NEW', note: 'entregar de manhã' },
  { id: 1043, total: 19.9, status: 'PAID' },
  { id: 1045, total: 118.5, status: 'NEW' },
];

function formatar(valor: number): string {
  return valor.toFixed(2) + ' EUR';
}

function totalDaEncomenda(id: number): number | undefined {
  const order = orders.find((o) => o.id === id);
  return order?.total;
}

function notaEmMaiusculas(order: Order): string {
  return order.note?.toUpperCase() ?? 'SEM NOTA';
}

class Contador {
  total = 0;

  somar(valor: number): void {
    this.total += valor;
  }
}

let ultimoErro: string | null = null;

const contador = new Contador();
for (const order of orders) {
  contador.somar(order.total);
}

console.log('Total faturado:', formatar(contador.total));
console.log('Último erro:', ultimoErro ?? 'nenhum');
const total1042 = totalDaEncomenda(1042);
const total9999 = totalDaEncomenda(9999);
console.log('Encomenda 1042:', total1042 === undefined ? 'não existe' : formatar(total1042));
console.log('Nota da 1043:', notaEmMaiusculas(orders[1]));
console.log('Encomenda 9999:', total9999 === undefined ? 'não existe' : formatar(total9999));
console.log(`Ambiente ${ambiente.name} em ${ambiente.baseUrl}, timeout ${ambiente.timeoutMs} ms`);
