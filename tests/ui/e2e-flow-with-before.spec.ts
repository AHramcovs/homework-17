import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login-page'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'

let loginPage: LoginPage

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page)
  await loginPage.open()
})

test('signIn button disabled when incorrect data inserted', async () => {
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkEnabled(false)
})

test('error message displayed when incorrect credentials used', async () => {
  await loginPage.signIn(USERNAME, `${PASSWORD}wrong`)
  await expect(loginPage.authorizationErrorPopup).toContainText('Incorrect credentials')
  await loginPage.signInButton.checkVisible()
})

test('login with correct credentials and verify order creation page', async () => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.statusButton.checkVisible()
  await orderCreationPage.usernameField.checkVisible()
  await orderCreationPage.phoneField.checkVisible()
  await orderCreationPage.commentField.checkVisible()
  await orderCreationPage.createOrderButton.checkVisible()
})

test('login and create order', async () => {
  const orderCreationPage = await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.phoneField.checkVisible()
  await orderCreationPage.createOrder('E2E Tester', faker.string.numeric(8), 'Playwright order')
  await orderCreationPage.checkOrderCreated()
})
