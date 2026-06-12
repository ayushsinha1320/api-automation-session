import { APIRequestContext } from '@playwright/test';

export class BaseApi {

  constructor(private request: APIRequestContext) {}

  get(url: string, options?: object) {
    return this.request.get(url, options);
  }

  post(url: string, options?: object) {
    return this.request.post(url, options);
  }

  put(url: string, options?: object) {
    return this.request.put(url, options);
  }

  patch(url: string, options?: object) {
    return this.request.patch(url, options);
  }

  delete(url: string, options?: object) {
    return this.request.delete(url, options);
  }
}