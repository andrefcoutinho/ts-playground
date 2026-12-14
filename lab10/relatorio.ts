interface Config {
  baseUrl: string;
  cliente: string;
  moeda: string;
}

interface Encomenda {
  id: number;
  produto: string;
  total: number;
  estado: 'NEW' | 'PAID' | 'CANCELLED';
}

const config: Config = {
  baseUrl: 'http://localhost:3000',
  cliente: 'ana',
  moeda: 'EUR',
};

const encomendas: Encomenda[] = [
  { id: 1042, produto: 'Caneca Playwright', total: 59.8, estado: 'NEW' },
  { id: 1043, produto: 'T-shirt TypeScript', total: 19.9, estado: 'PAID' },
  { id: 1045, produto: 'Livro de QA', total: 118.5, estado: 'NEW' },
];

async function lerEstadoDaApp(baseUrl: string): Promise<string> {
  const res = await fetch(`${baseUrl}/api/health`);
  return await res.text();
}

async function main() {
  console.log(`Aplicação: ${await lerEstadoDaApp(config.baseUrl)}`);
  console.log(`Encomendas de ${config.cliente}:`);

  for (const encomenda of encomendas) {
    console.log(
      `  ${encomenda.id} ${encomenda.produto}: ${encomenda.total} ${config.moeda}`,
    );
  }

  const novas = encomendas.filter((encomenda) => encomenda.estado === 'NEW');
  const nomes = novas.map((encomenda) => encomenda.produto.toUpperCase());
  console.log(`Por pagar (${novas.length}): ${nomes.join(', ')}`);
}

main();
