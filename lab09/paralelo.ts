const BASE = 'http://localhost:3000';
const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

async function pedir<T>(path: string): Promise<T> {
  await sleep(800);
  const res = await fetch(`${BASE}${path}`);
  return (await res.json()) as T;
}

async function main() {
  console.time('em sequência');
  const health = await pedir<{ status: string }>('/api/health');
  const products = await pedir<unknown[]>('/api/products');
  console.timeEnd('em sequência');

  console.log(health.status, products.length);

  console.time('em simultâneo');
  const [health2, products2] = await Promise.all([
    pedir<{ status: string }>('/api/health'),
    pedir<unknown[]>('/api/products'),
  ]);
  console.timeEnd('em simultâneo');
  console.log(health2.status, products2.length);
}

main();
