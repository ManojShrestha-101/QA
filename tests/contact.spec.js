import { test } from '@playwright/test';
import { LoginPage } from '../pageObjects/login.po.js';
import { ContactPage } from '../pageObjects/contact.po.js';
const testData = require('../fixtures/testFixture.json');
const contactTestData = require('../fixtures/contactFixture.json');
const { authenticateUser, createEntity } = require('../utils/helper.spec.js');

test.beforeEach(async ({ page, request }) => {
    const uniqueUser = `qa-contact-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`;
    testData.validUser.username = uniqueUser;
    testData.validUser.password = 'password123';

    const registerResponse = await request.post('http://thinking-tester-contact-list.herokuapp.com/users', {
        data: {
            firstName: 'QA',
            lastName: 'Contact',
            email: testData.validUser.username,
            password: testData.validUser.password
        }
    });
    if (registerResponse.status() !== 201) {
        throw new Error(`Failed to register test user: ${registerResponse.status()} ${await registerResponse.text()}`);
    }

    const login = new LoginPage(page);
    await page.goto('/');
    await login.login(testData.validUser.username, testData.validUser.password);
    await login.verifyValidLogin();
});

test.describe('Contact testcases', () => {
    test.describe.configure({ mode: 'serial' });

    test('Contact Add Test', async ({ page }) => {
        const contactData = contactTestData.contactDetails;
        const contact = new ContactPage(page);
        await contact.contactAdd(
            contactData.firstName,
            contactData.lastName,
            contactData.dob,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );
        await contact.viewContact();
        await contact.getEntity(contactData.email);
        
        await contact.validateContactCreated(
            contactData.firstName,
            contactData.lastName,
            contactData.dob,
            contactData.email,
            contactData.phone,
            contactData.address,
            contactData.city,
            contactData.state,
            contactData.postal,
            contactData.country
        );
    });

    test('Contact Edit Test', async ({ page, request }) => {
        const Data = {
            "firstName": "John",
            "lastName": "Doe",
            "birthdate": "1996-06-30",
            "email": "jhondoe@gmail.com",
            "phone": "9876543210",
            "address": "Kathmandu",
            "city": "Kathmandu",
            "state": "Bagmati",
            "postal": "12345",
            "country": "Nepal"
        };

        const contact = new ContactPage(page);

        const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
        await createEntity(Data, accessToken, '/contacts', { request });
        await page.reload();

        await contact.viewContact();
        await contact.contactEdit({
            ...Data,
            lastName: contactTestData.editContact.lastName
        });

        await contact.validateContactEdited(
            Data.firstName,
            contactTestData.editContact.lastName
        );
    });

    test('Contact Delete Test', async ({ page, request }) => {
        const Data = {
            "firstName": "John",
            "lastName": "Doe",
            "birthdate": "1996-06-30",
            "email": "jhondoe.delete@gmail.com",
            "phone": "9876543210",
            "address": "Kathmandu",
            "city": "Kathmandu",
            "state": "Bagmati",
            "postal": "12345",
            "country": "Nepal"
        };
        const contact = new ContactPage(page);
        const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
        await createEntity(Data, accessToken, '/contacts', { request });
        await page.reload();
        await contact.viewContact(Data.email);
        const id = await getEntity(accessToken, '/contacts', '202', { request });
        await contact.contactDelete();
        await validateEntity(accessToken, `/contacts/${id}`, '404', { request });
    });
});