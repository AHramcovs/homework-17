import { test } from '@playwright/test'
import { LoginPage } from '../pages/login-page'
import { OrderPage } from '../pages/order-page'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'


test('TL-17-1 signIn button disabled when incorrect data inserted', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.open()
  await loginPage.usernameField.fill(faker.lorem.word(2))
  await loginPage.passwordField.fill(faker.lorem.word(7))
  await loginPage.signInButton.checkVisible()
  await loginPage.signInButton.checkEnabled(false)
})

test('TL-17-2 login with correct credentials and verify order creation page', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderCreationPage = new OrderPage(page)

  await loginPage.open()
  await orderCreationPage.phoneField.checkAttached(false)
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.statusButton.checkVisible()
  await orderCreationPage.phoneField.checkVisible()
  await orderCreationPage.usernameField.checkVisible()
  await orderCreationPage.commentField.checkVisible()
  await orderCreationPage.createOrderButton.checkVisible()
  await orderCreationPage.logoutButton.checkVisible()
})

test('TL-17-3 login and create an order successfully', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderCreationPage = new OrderPage(page)

  await loginPage.open()
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.phoneField.checkVisible()

  await orderCreationPage.createOrder(
    'E2E Tester',
    faker.string.numeric(8),
    'Playwright order',
  )

  await orderCreationPage.checkOrderCreated()
})

test('TL-17-4 login and check order form validation errors', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderCreationPage = new OrderPage(page)

  await loginPage.open()
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.phoneField.checkVisible()

  await orderCreationPage.usernameField.fill('A')
  await orderCreationPage.phoneField.fill('12')

  await orderCreationPage.checkUsernameError()
  await orderCreationPage.checkPhoneError()
  await orderCreationPage.createOrderButton.checkEnabled(false)
  await orderCreationPage.checkOrderNotCreated()
})

test('TL-17-5 login and log out', async ({ page }) => {
  const loginPage = new LoginPage(page)
  const orderCreationPage = new OrderPage(page)

  await loginPage.open()
  await loginPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.phoneField.checkVisible()
  await orderCreationPage.logoutButton.click()

  await loginPage.signInButton.checkVisible()
  await orderCreationPage.phoneField.checkAttached(false)
})
