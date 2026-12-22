const {expect} = require('@playwright/test');

exports.ContactPage = class ContactPage {
    constructor(page) {
        this.page = page;
        this.addContact = '#add-contact';
        this.firstName = '#firstName';
        this.lastName = '#lastName';
        this.dob = '#birthdate';
        this.email = '#email';
        this.phone = '#phone';
        this.address = '#street1';
        this.city = '#city';
        this.state = '#stateProvince';
        this.postal = '#postalCode';
        this.country = '#country';
        this.Save = 'button:has-text("Submit")';
        this.savedFirstName = '//span[@class="first-name"]';
        this.savedLastName = '//span[@class="last-name"]';
        this.savedDob = '//span[@id="birthdate"]';
        this.savedEmail = '//span[@class="email"]';
        this.savedPhone = '//span[@class="phone"]';
        this.savedAddress = '//span[@class="street"]';
        this.savedCity = '//span[@class="city"]';
        this.savedState = '//span[@class="stateProvince"]';
        this.savedPostal = '//span[@class="postalCode"]';
        this.savedCountry = '//span[@class="country"]';
        this.viewCeatedContact = 'table tr';
        this.editContact = '//button[@id="edit-contact"]';
        this.deleteContactButton = '//button[@id="delete-contact"]';

    }
    async contactAdd(firstName, lastName, dateOfBirth, email, phone, address, city, state, postal, country) {
        await this.page.locator(this.addContact).click();
        await this.page.locator(this.firstName).fill(firstName);
        await this.page.locator(this.lastName).fill(lastName);
        await this.page.locator(this.dob).fill(dateOfBirth);
        await this.page.locator(this.email).fill(email);
        await this.page.locator(this.phone).fill(phone);
        await this.page.locator(this.address).fill(address);
        await this.page.locator(this.city).fill(city);
        await this.page.locator(this.state).fill(state);
        await this.page.locator(this.postal).fill(postal);
        await this.page.locator(this.country).fill(country);
        await Promise.all([
            this.page.waitForURL(url => url.pathname.endsWith('/contactList'), { timeout: 30000 }),
            this.page.locator(this.Save).click()
        ]);

    }

    async validateContactCreated(fName, lName, dob, email, phone, address, city, state, postal, country) {
        await expect(this.page.getByText(`First Name: ${fName}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Last Name: ${lName}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Date of Birth: ${dob}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Email: ${email}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Phone: ${phone}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Street Address 1: ${address}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`City: ${city}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`State or Province: ${state}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Postal Code: ${postal}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Country: ${country}`, { exact: true })).toBeVisible();
    }
    async viewContact(email) {
        await this.page
            .getByRole('row')
            .filter({ hasText: email })
            .first()
            .click();
    }

    async contactEdit(contactData) {
        await this.page.locator(this.editContact).click();
        await this.page.locator(this.firstName).fill(contactData.firstName);
        await this.page.locator(this.lastName).fill(contactData.lastName);
        await this.page.locator(this.dob).fill(contactData.birthdate || contactData.dob);
        await this.page.locator(this.email).fill(contactData.email);
        await this.page.locator(this.phone).fill(contactData.phone);
        await this.page.locator(this.address).fill(contactData.address);
        await this.page.locator(this.city).fill(contactData.city);
        await this.page.locator(this.state).fill(contactData.state);
        await this.page.locator(this.postal).fill(contactData.postal);
        await this.page.locator(this.country).fill(contactData.country);
        const [response] = await Promise.all([
            this.page.waitForResponse(
                response => response.url().includes('/contacts/') && response.request().method() === 'PUT',
                { timeout: 10000 }
            ),
            this.page.locator(this.Save).click()
        ]);
        if (!response.ok()) {
            throw new Error(`Failed to edit contact: ${response.status()} ${await response.text()}`);
        }
        await expect(this.page.locator(this.editContact)).toBeVisible();
    }

    async validateContactEdited(firstName, lastName) {
        await expect(this.page.getByText(`First Name: ${firstName}`, { exact: true })).toBeVisible();
        await expect(this.page.getByText(`Last Name: ${lastName}`, { exact: true })).toBeVisible();
    }

    async contactDelete() {
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });
        const [response] = await Promise.all([
            this.page.waitForResponse(
                response => response.url().includes('/contacts/') && response.request().method() === 'DELETE',
                { timeout: 10000 }
            ),
            this.page.getByRole('button', { name: 'Delete Contact' }).click()
        ]);
        if (!response.ok()) {
            throw new Error(`Failed to delete contact: ${response.status()} ${await response.text()}`);
        }
        await this.page.waitForURL('**/contactList', { timeout: 10000 });
    }
   
}
