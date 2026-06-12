import { APIRequestContext } from '@playwright/test';
import dotenv from "dotenv";
dotenv.config();

export class AuthUtil{

  static async getToken(request: APIRequestContext): Promise<string> {

    const response = await request.post('/auth', {
      headers: {
        'Content-Type': 'application/json'
      },
      data: {
        username: process.env.USERNAME,
        password: process.env.PASSWORD
      }
    });

    const responseBody = await response.json();

    return responseBody.token;
  }
}