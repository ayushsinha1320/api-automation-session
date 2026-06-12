import Ajv from 'ajv';
import bookingSchema from "../schemas/bookingSchema.json";

export class SchemaValidator {
    private static ajv = new Ajv();

    private static validateBookingSchema =
        SchemaValidator.ajv.compile(bookingSchema);

        static validate(data: object) {
            return {
                isValid: this.validateBookingSchema(data),
                errors: this.validateBookingSchema.errors
            };
        }


}