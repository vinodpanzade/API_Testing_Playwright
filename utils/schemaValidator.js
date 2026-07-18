const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

class SchemaValidator {
    static validate(schema, data) {
        const validate = ajv.compile(schema);
        const valid = validate(data);
        
        if (!valid) {
            const errors = validate.errors.map(err => `${err.instancePath} ${err.message}`).join(', ');
            return { valid: false, errors };
        }
        return { valid: true };
    }
}

module.exports = SchemaValidator;
