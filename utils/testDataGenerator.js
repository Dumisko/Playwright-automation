
import { faker } from '@faker-js/faker';

export class TestDataGenerator {

  static generateCustomer() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      postalCode: faker.string.numeric(6)
    };
  }

  static generateProduct() {
    return {
      title: faker.commerce.productName(),
      price: Number(
        faker.commerce.price({ min: 100, max: 5000 })
      ),
      description: faker.commerce.productDescription()
    };
  }

  static generateEmail() {
    return faker.internet.email();
  }

}
