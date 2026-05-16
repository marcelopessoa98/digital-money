describe('Testes e2e - Tela de login', () => {
  it('Preencher com dados válidos', () => {
    cy.visit('http://localhost:3000/')

    cy.prompt([
      "Digite um e-mail válido para teste: gabriel@email.com",
      "Digite uma senha válida para teste (mínimo 6 caracteres): 123456"
    ])
  })
})