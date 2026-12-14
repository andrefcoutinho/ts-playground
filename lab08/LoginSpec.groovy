// Lab 08 · O teste de login da suite atual (Groovy + Selenium), como no slide.
// Compara-o, linha a linha, com tests/login.spec.ts.

def 'login com sucesso'() {                                        // G1
  driver.get("${baseUrl}/login")                                   // G2
  driver.findElement(By.id('user'))                                // G3
        .sendKeys('ana')
  driver.findElement(By.id('pass'))                                // G4
        .sendKeys('s3cret')
  driver.findElement(By.id('entrar')).click()                      // G5

  new WebDriverWait(driver, 10).until(                             // G6
    visibilityOfElementLocated(By.tagName('h1')))
  assert driver.findElement(By.tagName('h1'))                      // G7
               .text == 'Olá, Ana'
}                                                                  // G8

// Noutro sítio da classe, fora do teste:
//   def setup()   { driver = new ChromeDriver() }                 // G9
//   def cleanup() { driver.quit() }                               // G10
