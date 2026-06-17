class BaseAPI {
    constructor(request) {
        this.request = request;
    }

    async get(url) {
        return await this.request.get(url);
    }

    async post(url, body) {
        return await this.request.post(url, {
            data: body
        });
    }

    async put(url, body) {
        return await this.request.put(url, {
            data: body
        });
    }

    async delete(url) {
        return await this.request.delete(url);
    }
}

module.exports = BaseAPI;