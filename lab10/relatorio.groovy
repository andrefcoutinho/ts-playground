// Lab 10 · Script utilitário da suite atual: resume as encomendas de um cliente.
// Converte-o para TypeScript em lab10/relatorio.ts

import org.openqa.selenium.By

def config = [baseUrl: 'http://localhost:3000', cliente: 'ana', moeda: 'EUR']

def encomendas = [
    [id: 1042, produto: 'Caneca Playwright',  total: 59.80,  estado: 'NEW'],
    [id: 1043, produto: 'T-shirt TypeScript', total: 19.90,  estado: 'PAID'],
    [id: 1045, produto: 'Livro de QA',        total: 118.50, estado: 'NEW'],
]

// Abre o browser e lê o estado da aplicação
def lerEstadoDaApp(driver, baseUrl) {
    driver.get("${baseUrl}/api/health")
    return driver.findElement(By.tagName('body')).text
}

println "Aplicação: ${lerEstadoDaApp(driver, config.baseUrl)}"
println "Encomendas de ${config.cliente}:"

encomendas.each { e ->
    println "  ${e.id} ${e.produto}: ${e.total} ${config.moeda}"
}

def novas = encomendas.findAll { it.estado == 'NEW' }
def nomes = novas.collect { it.produto.toUpperCase() }
println "Por pagar (${novas.size()}): ${nomes.join(', ')}"
