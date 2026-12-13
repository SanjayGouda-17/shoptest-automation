// Centralized test data used across test files.
// Keeping test data in one file makes tests easier to read and maintain.

module.exports = {
  users: {
    validUser: {
      username: 'standard_user',
      password: 'secret_sauce',
    },
    invalidUser: {
      username: 'invalid_user',
      password: 'wrong_password',
    },
  },

  products: {
    backpack: {
      name: 'Sauce Labs Backpack',
      price: '$29.99',
      testIdSuffix: 'sauce-labs-backpack',
    },
    bikeLight: {
      name: 'Sauce Labs Bike Light',
      price: '$9.99',
      testIdSuffix: 'sauce-labs-bike-light',
    },
    boltTshirt: {
      name: 'Sauce Labs Bolt T-Shirt',
      price: '$15.99',
      testIdSuffix: 'sauce-labs-bolt-t-shirt',
    },
  },

  checkoutInfo: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  },

  messages: {
    invalidLoginError:
      'Epic sadface: Username and password do not match any user in this service',
    firstNameRequiredError: 'Error: First Name is required',
    lastNameRequiredError: 'Error: Last Name is required',
    postalCodeRequiredError: 'Error: Postal Code is required',
    orderConfirmationHeader: 'Thank you for your order!',
    orderConfirmationText:
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
  },
};
