import { BaseApi } from './BaseApi';
import dotenv from "dotenv";
dotenv.config();

export class BookingApi extends BaseApi {

  createBooking(body: any) {
    return this.post('/booking', {
      headers: {
        'Content-Type': 'application/json'
      },
      data: body
    });
  }

  getBooking(id: number) {
    return this.get(`/booking/${id}`);
  }

  updateBooking(id: number, body: any, token: any) {
    return this.put(`/booking/${id}`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': token
      },
      data: body
    });
  }

  partialUpdateBooking(id: number, body: any) {
    return this.patch(`/booking/${id}`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      data: body
    });
  }

  deleteBooking(id: number, token: any) {
    return this.delete(`/booking/${id}`, {
      headers: {
        'Content-Type': 'application/json',
        'Cookie': token
      }
    });
  }
}