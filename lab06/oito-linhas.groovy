// Lab 06 · Traduz estas oito linhas para TypeScript, em lab06/oito-linhas.ts
// Tenta primeiro SEM consultar a tabela do slide.

def nome = 'Ana'                                          // 1
def ids = [1042, 1043, 1045]                              // 2
def user = [id: 1, ativo: true, email: null]              // 3
def dobro = { x -> x * 2 }                                // 4
ids.each { println it }                                   // 5
def recentes = ids.findAll { it > 1042 }                  // 6
println "Olá ${nome}, tens ${ids.size()} encomendas"      // 7
def contacto = user?.email ?: 'n/a'                       // 8

println "${dobro(21)} ${recentes} ${contacto}"
