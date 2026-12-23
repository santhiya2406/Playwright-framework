import {faker} from '@faker-js/faker'

export type RegistrationUser = {
    firstName: string;
    lastName: string;
    dob: string;
    country: string;
    postalCode: string;
    houseNumber: string;
    street: string;
    city: string;
    state: string;
    phone: string;
    email: string;
    password: string;
};

export const createUser = () =>{
    return {
        firstName : faker.person.firstName(),
        lastName :  faker.person.lastName(),
        dob: faker.date.birthdate().toISOString().split('T')[0]!,
        country : faker.location.country(),
        postalCode : faker.location.zipCode(),
        houseNumber: faker.number.int({min: 1, max: 999}).toString(),
        street: faker.location.street(),
        city : faker.location.city(),
        state : faker.location.state(),
        phone : faker.phone.number(),
        email : faker.internet.email(),
        password : faker.internet.password()
    }
}