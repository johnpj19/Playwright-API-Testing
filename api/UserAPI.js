import { BaseAPI } from '../utils/BaseAPI.js';

export class UserAPI extends BaseAPI {

    constructor(request) {
        super(request);
    }

    async getUsers(page = 2) {
        return await this.get(`/users?page=${page}`);
    }

    async getUser(id) {
        return await this.get(`/users/${id}`);
    }
}