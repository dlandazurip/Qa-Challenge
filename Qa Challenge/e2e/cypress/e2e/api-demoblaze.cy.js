/// <reference types="cypress" />

describe('Demoblaze API - Opción 1 (signup y login) con Cypress', () => {
  const baseUrl = 'https://api.demoblaze.com'
  const username = `diegolandazuri`
  const password = 'Password01.'
  let token

  it('1) Signup - usuario nuevo', () => {
    cy.request('POST', `${baseUrl}/signup`, {
      username, password
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('')
    })
  })

  it('2) Signup - usuario ya existente', () => {
    cy.request('POST', `${baseUrl}/signup`, {
      username, password
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('errorMessage')
    })
  })

  it('3) Login - credenciales válidas', () => {
    cy.request('POST', `${baseUrl}/login`, {
      username, password
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('Auth_token')
      token = res.body.Auth_token
      expect(token).to.be.a('string').and.not.be.empty
    })
  })

  it('4) Login - password incorrecto', () => {
    cy.request('POST', `${baseUrl}/login`, {
      username, password: 'incorrecta'
    }).then((res) => {
      expect(res.status).to.eq(200)
      const b = res.body || {}
      expect(b.errorMessage || b.msg).to.be.a('string')
    })
  })
})
