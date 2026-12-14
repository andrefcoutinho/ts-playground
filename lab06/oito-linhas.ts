const nome = 'Ana';
const ids: number[] = [1042, 1043, 1045];
const user: { id: number; ativo: boolean; email: string | null } = {
  id: 1,
  ativo: true,
  email: null,
};
const dobro = (x: number) => x * 2;
ids.forEach((id) => console.log(id));
const recentes = ids.filter((id) => id > 1042);
console.log(`Olá ${nome}, tens ${ids.length} encomendas`);
const contacto = user?.email ?? 'n/a';

console.log(`${dobro(21)} ${recentes} ${contacto}`);
