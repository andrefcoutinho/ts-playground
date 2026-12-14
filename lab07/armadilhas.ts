// Lab 07 · Script convertido de Groovy "à pressa".
// Compila sem erros (npx tsc --noEmit) mas dá CINCO resultados errados.
//   npx tsx lab07/armadilhas.ts
// Cada bloco imprime o que obteve e o que devia ter obtido.

import { isDeepStrictEqual } from 'node:util';

interface Order {
  id: number;
  total: number;
  quantity: number | string; // vem de um campo de formulário: pode chegar como texto
  note?: string | null;
}

const nome = 'Ana';
const order: Order = { id: 1042, total: 0, quantity: '' };

// --- 1 ---
const saudacao = `Olá ${nome}, a encomenda ${order.id} foi registada`;
console.log('1. obtido  :', saudacao);
console.log('   esperado: Olá Ana, a encomenda 1042 foi registada\n');

// --- 2 ---
const semQuantidade = order.quantity === 0;
console.log('2. obtido  : quantidade é zero?', semQuantidade);
console.log('   esperado: quantidade é zero? false  (o campo está vazio, não tem um zero)\n');

// --- 3 ---
const esperado = { id: 1042, total: 0 };
const recebido = { id: order.id, total: order.total };
console.log('3. obtido  : a resposta é a esperada?', isDeepStrictEqual(esperado, recebido));
console.log('   esperado: a resposta é a esperada? true\n');

// --- 4 ---
const totalAMostrar = order.total ?? 'sem total';
console.log('4. obtido  : total =', totalAMostrar);
console.log('   esperado: total = 0  (uma encomenda grátis tem total 0)\n');

// --- 5 ---
function temNota(o: Order): boolean {
  return o.note !== null && o.note !== undefined;
}
console.log('5. obtido  : tem nota?', temNota(order));
console.log('   esperado: tem nota? false  (esta encomenda não tem o campo note)');
