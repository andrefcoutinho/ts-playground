// Lab 09 · Antes de correr: escreve no papel a ordem em que as letras aparecem.
//   npx tsx lab09/ordem.ts

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function abrirPagina(): Promise<void> {
  console.log('B. a abrir a página');
  await sleep(300);
  console.log('C. página aberta');
}

async function clicarEmPagar(): Promise<string> {
  console.log('D. clique em Pagar');
  await sleep(500);
  console.log('E. pagamento confirmado');
  return 'Pago';
}

async function main() {
  console.log('A. início do teste');
  await abrirPagina();
  const estado = await clicarEmPagar();
  console.log('F. estado:', estado);
  console.log('G. fim do teste');
}

main();
