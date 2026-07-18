require('dotenv').config();

const config = {
    baseUrl: process.env.BASE_URL || 'https://jsonplaceholder.typicode.com',
    environment: process.env.ENVIRONMENT || 'qa',
    timeout: 10000
};

module.exports = config;
