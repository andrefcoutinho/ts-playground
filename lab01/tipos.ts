const baseUrl = 'http://localhost:3000';
let ambiente = 'qa';
let retries = 2;
const headless = true;
const timeoutMs = retries * 5000;

console.log(baseUrl, ambiente, retries, headless, timeoutMs);

const browsers: string[] = ['chromium', 'firefox'];
browsers.push('webkit');

interface User {
  username: string;
  password: string;
  role: 'admin' | 'viewer' | 'guest';
  email?: string; // opcional
}

const ana: User = { username: 'ana', password: 's3cret', role: 'admin', email: 'ana@loja.pt' };
const guest: User = { username: 'guest', password: 'guest', role: 'guest' };

function contacto(user: User): string {
  return user.email?.toUpperCase() ?? 'sem email';
}

console.log(contacto(ana), contacto(guest));

const resposta = JSON.parse('{"usernme":"rui","password":"viewer123","role":"viewer"}') as User;
console.log(resposta.username.toUpperCase());
