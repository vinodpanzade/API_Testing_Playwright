const config = require('../config/env');

class ApiClient {

    constructor(requestContext) {
        this.request = requestContext;
    }

    /**
     * Generic GET request
     * @param {string} endpoint 
     * @param {object} options { params, headers }
     */

    async get(endpoint, options = {}) {
        const start = Date.now();
        const response = await this.request.get(endpoint, options);
        const duration = Date.now() - start;
        await this.logResponse(response, 'GET', endpoint, duration);
        return response;
    }

    /**
     * Generic POST request
     * @param {string} endpoint 
     * @param {object} options { data, headers, params }
     */

    async post(endpoint, options = {}) {
        const start = Date.now();
        const response = await this.request.post(endpoint, options);
        const duration = Date.now() - start;
        await this.logResponse(response, 'POST', endpoint, duration);
        return response;
    }

    /**
     * Generic PUT request
     * @param {string} endpoint 
     * @param {object} options { data, headers }
     */
    
    async put(endpoint, options = {}) {
        const start = Date.now();
        const response = await this.request.put(endpoint, options);
        const duration = Date.now() - start;
        await this.logResponse(response, 'PUT', endpoint, duration);
        return response;
    }

    /**
     * Generic DELETE request
     * @param {string} endpoint 
     * @param {object} options { headers }
     */
    async delete(endpoint, options = {}) {
        const start = Date.now();
        const response = await this.request.delete(endpoint, options);
        const duration = Date.now() - start;
        await this.logResponse(response, 'DELETE', endpoint, duration);
        return response;
    }

    async logResponse(response, method, endpoint, duration) {
        const fullUrl = endpoint.startsWith('http') ? endpoint : `${config.baseUrl}${endpoint}`;
        
        process.stdout.write(`\n--------------------------------------------------\n`);
        process.stdout.write(`Request: ${method} ${fullUrl}\n`);
        process.stdout.write(`Status: ${response.status()}\n`);
        process.stdout.write(`Response Time: ${duration}ms\n`);
        try {
            const body = await response.json();
            process.stdout.write(`Response Body: ${JSON.stringify(body, null, 2)}\n`);
        } catch (e) {
            process.stdout.write(`Response Body: [Non-JSON or Empty]\n`);
        }
        process.stdout.write(`--------------------------------------------------\n`);
    }
}

module.exports = ApiClient;
