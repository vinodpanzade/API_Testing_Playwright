const { faker } = require('@faker-js/faker');

class DataGenerator {
    /**
     * Generates a post object with plain English titles and descriptions
     * @returns {object} { title, body, userId }
     */
    static generatePost() {
        return {
            title: `How to use ${faker.commerce.productName()}`,
            body: `This article explains the best features of ${faker.commerce.productName()}. ${faker.company.catchPhrase()}!`,
            userId: faker.number.int({ min: 1, max: 10 })
        };
    }

    /**
     * Generates update data with plain English
     * @returns {object} { title, body }
     */
    static generateUpdatePost() {
        return {
            title: `Updated guide for ${faker.commerce.productName()}`,
            body: `We have updated the manual because ${faker.company.bs()}. It is now more ${faker.commerce.productAdjective()}.`,
            userId: faker.number.int({ min: 1, max: 10 })
        };
    }
}

module.exports = DataGenerator;
