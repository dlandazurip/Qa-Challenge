describe('Saucedemo - Flujo de compra (Opción 1)', () => {
  const user = { username: 'standard_user', password: 'secret_sauce' }

  it('Login, agrega 2 productos, checkout y valida confirmación', () => {
    // Login
    cy.visit('/')
    cy.get('[data-test="username"]').type(user.username)
    cy.get('[data-test="password"]').type(user.password)
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', '/inventory.html')

    // Agregar 2 productos
    cy.get('[data-test^="add-to-cart-"]').eq(0).click()
    cy.get('[data-test^="add-to-cart-"]').eq(1).click()

    // Ver carrito
    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart.html')
    cy.get('.cart_item').should('have.length.at.least', 2)

    // Checkout
    cy.get('[data-test="checkout"]').click()
    cy.url().should('include', '/checkout-step-one.html')
    cy.get('[data-test="firstName"]').type('Diego')
    cy.get('[data-test="lastName"]').type('Landazuri')
    cy.get('[data-test="postalCode"]').type('17000')
    cy.get('[data-test="continue"]').click()

    // Finalizar compra
    cy.url().should('include', '/checkout-step-two.html')
    cy.get('[data-test="finish"]').click()
    cy.url().should('include', '/checkout-complete.html')
    cy.get('.complete-header').should('contain.text', 'Thank you for your order')
  })
})