export class BaseAPI {
    constructor(request) {
        this.request = request;
        this.baseUrl = 'https://reqres.in/api';
    }

    async get(url) {
        return await this.request.get(`${this.baseUrl}${url}`);
    }

    async post(url, body) {
        return await this.request.post(`${this.baseUrl}${url}`, {
            data: body
        });
    }

    async put(url, body) {
        return await this.request.put(`${this.baseUrl}${url}`, {
            data: body
        });
    }

    async delete(url) {
        return await this.request.delete(`${this.baseUrl}${url}`);
    }
}