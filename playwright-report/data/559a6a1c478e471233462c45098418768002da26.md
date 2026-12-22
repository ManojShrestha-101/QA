# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: contact.spec.js >> Contact testcases >> Contact Add Test
- Location: tests\contact.spec.js:34:5

# Error details

```
TypeError: contact.getEntity is not a function
```

# Page snapshot

```yaml
- generic [active] [ref=f3e1]:
  - generic [ref=f3e2]:
    - banner [ref=f3e3]:
      - heading "Contact List" [level=1] [ref=f3e4]
      - button "Logout" [ref=f3e5]
    - paragraph [ref=f3e6]: Click on any contact to view the Contact Details
    - paragraph [ref=f3e7]:
      - button "Add a New Contact" [ref=f3e8]
    - table [ref=f3e10]:
      - rowgroup [ref=f3e11]:
        - row [ref=f3e12]:
          - columnheader "Name" [ref=f3e13]
          - columnheader "Birthdate" [ref=f3e14]
          - columnheader "Email" [ref=f3e15]
          - columnheader "Phone" [ref=f3e16]
          - columnheader "Address" [ref=f3e17]
          - columnheader "City, State/Province, Postal Code" [ref=f3e18]
          - columnheader "Country" [ref=f3e19]
      - rowgroup
      - row [ref=f3e20]:
        - cell "Rajan Dongol" [ref=f3e21]
        - cell "2023-01-09" [ref=f3e22]
        - cell "rajan@dongol.com" [ref=f3e23]
        - cell "3636363636" [ref=f3e24]
        - cell "Khusibun" [ref=f3e25]
        - cell "Kathmandu Bagmati 62701" [ref=f3e26]
        - cell "India" [ref=f3e27]
  - contentinfo [ref=f3e28]:
    - paragraph [ref=f3e29]: Created by Kristin Jackvony, Copyright 2021
```

# Test source

```ts
  1   | import { test } from '@playwright/test';
  2   | import { LoginPage } from '../pageObjects/login.po.js';
  3   | import { ContactPage } from '../pageObjects/contact.po.js';
  4   | const testData = require('../fixtures/testFixture.json');
  5   | const contactTestData = require('../fixtures/contactFixture.json');
  6   | const { authenticateUser, createEntity } = require('../utils/helper.spec.js');
  7   | 
  8   | test.beforeEach(async ({ page, request }) => {
  9   |     const uniqueUser = `qa-contact-${Date.now()}-${Math.random().toString(36).slice(2)}@example.com`;
  10  |     testData.validUser.username = uniqueUser;
  11  |     testData.validUser.password = 'password123';
  12  | 
  13  |     const registerResponse = await request.post('http://thinking-tester-contact-list.herokuapp.com/users', {
  14  |         data: {
  15  |             firstName: 'QA',
  16  |             lastName: 'Contact',
  17  |             email: testData.validUser.username,
  18  |             password: testData.validUser.password
  19  |         }
  20  |     });
  21  |     if (registerResponse.status() !== 201) {
  22  |         throw new Error(`Failed to register test user: ${registerResponse.status()} ${await registerResponse.text()}`);
  23  |     }
  24  | 
  25  |     const login = new LoginPage(page);
  26  |     await page.goto('/');
  27  |     await login.login(testData.validUser.username, testData.validUser.password);
  28  |     await login.verifyValidLogin();
  29  | });
  30  | 
  31  | test.describe('Contact testcases', () => {
  32  |     test.describe.configure({ mode: 'serial' });
  33  | 
  34  |     test('Contact Add Test', async ({ page }) => {
  35  |         const contactData = contactTestData.contactDetails;
  36  |         const contact = new ContactPage(page);
  37  |         await contact.contactAdd(
  38  |             contactData.firstName,
  39  |             contactData.lastName,
  40  |             contactData.dob,
  41  |             contactData.email,
  42  |             contactData.phone,
  43  |             contactData.address,
  44  |             contactData.city,
  45  |             contactData.state,
  46  |             contactData.postal,
  47  |             contactData.country
  48  |         );
  49  |         await contact.viewContact();
> 50  |         await contact.getEntity(contactData.email);
      |                       ^ TypeError: contact.getEntity is not a function
  51  |         
  52  |         await contact.validateContactCreated(
  53  |             contactData.firstName,
  54  |             contactData.lastName,
  55  |             contactData.dob,
  56  |             contactData.email,
  57  |             contactData.phone,
  58  |             contactData.address,
  59  |             contactData.city,
  60  |             contactData.state,
  61  |             contactData.postal,
  62  |             contactData.country
  63  |         );
  64  |     });
  65  | 
  66  |     test('Contact Edit Test', async ({ page, request }) => {
  67  |         const Data = {
  68  |             "firstName": "John",
  69  |             "lastName": "Doe",
  70  |             "birthdate": "1996-06-30",
  71  |             "email": "jhondoe@gmail.com",
  72  |             "phone": "9876543210",
  73  |             "address": "Kathmandu",
  74  |             "city": "Kathmandu",
  75  |             "state": "Bagmati",
  76  |             "postal": "12345",
  77  |             "country": "Nepal"
  78  |         };
  79  | 
  80  |         const contact = new ContactPage(page);
  81  | 
  82  |         const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
  83  |         await createEntity(Data, accessToken, '/contacts', { request });
  84  |         await page.reload();
  85  | 
  86  |         await contact.viewContact();
  87  |         await contact.contactEdit({
  88  |             ...Data,
  89  |             lastName: contactTestData.editContact.lastName
  90  |         });
  91  | 
  92  |         await contact.validateContactEdited(
  93  |             Data.firstName,
  94  |             contactTestData.editContact.lastName
  95  |         );
  96  |     });
  97  | 
  98  |     test('Contact Delete Test', async ({ page, request }) => {
  99  |         const Data = {
  100 |             "firstName": "John",
  101 |             "lastName": "Doe",
  102 |             "birthdate": "1996-06-30",
  103 |             "email": "jhondoe.delete@gmail.com",
  104 |             "phone": "9876543210",
  105 |             "address": "Kathmandu",
  106 |             "city": "Kathmandu",
  107 |             "state": "Bagmati",
  108 |             "postal": "12345",
  109 |             "country": "Nepal"
  110 |         };
  111 |         const contact = new ContactPage(page);
  112 |         const accessToken = await authenticateUser(testData.validUser.username, testData.validUser.password, { request });
  113 |         await createEntity(Data, accessToken, '/contacts', { request });
  114 |         await page.reload();
  115 |         await contact.viewContact(Data.email);
  116 |         const id = await getEntity(accessToken, '/contacts', '202', { request });
  117 |         await contact.contactDelete();
  118 |         await validateEntity(accessToken, `/contacts/${id}`, '404', { request });
  119 |     });
  120 | });
```