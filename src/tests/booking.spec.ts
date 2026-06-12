import { test, expect } from '@playwright/test';
import { BookingApi } from '../api/BookingApi';
import bookingData from '../data/bookingData.json';
import { AuthUtil } from '../utils/AuthUtil';
import { SchemaValidator } from "../utils/SchemaValidator"

let bookingId: number;

test.only("Create Booking", async ({ request }) => {

  let bookingApi: BookingApi;
  let response: any;

  await test.step('Create Booking', async () => {
    bookingApi = new BookingApi(request);

    response = await bookingApi.createBooking(
      bookingData.createBooking
    );
  });

  await test.step("Status to be 200", async () => { expect(response.status()).toBe(200); });

  await test.step("Storing Booking ID", async () => {
    const body = await response.json();
    bookingId = body.bookingid;
  });

});

test.only('Get Booking', async ({ request }) => {

  const bookingApi = new BookingApi(request);
  const response = await bookingApi.getBooking(bookingId);

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log(typeof(body.firstname));

  expect(body.firstname)
    .toBe(bookingData.createBooking.firstname);

  expect(body.lastname)
    .toBe(bookingData.createBooking.lastname);


  await test.step("Schema Validator", async () => {
    SchemaValidator.validate(body); 
  });
});

test('Update Booking', async ({ request }) => {

  const token = await AuthUtil.getToken(request);

  const bookingApi = new BookingApi(request);
  const response = await bookingApi.updateBooking(
    bookingId,
    bookingData.updateBooking,
    `token=${token}`
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.firstname)
    .toBe(bookingData.updateBooking.firstname);
});

test('Delete Booking', async ({ request }) => {
  const bookingApi = new BookingApi(request);
  const token = await AuthUtil.getToken(request);
  const response = await bookingApi.deleteBooking(bookingId, `token=${token}`);

  expect(response.status()).toBe(201);
});