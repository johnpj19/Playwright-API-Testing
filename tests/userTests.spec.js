import { test, expect } from '@playwright/test';
import { UserAPI } from '../api/UserAPI.js';

test('Verify user list', async ({ request }) => {

    const userAPI = new UserAPI(request);

    const response = await userAPI.getUsers();

console.log('Status:', response.status());

console.log('URL:', response.url());

const responseBody = await response.text();

console.log('Response Body:', responseBody);

expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.page).toBe(2);

    console.log(body);
});