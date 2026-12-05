
export class ApiHelper {
  constructor(request) {
    this.request = request;
  }

  async get(endpoint) {
    return await this.request.get(endpoint);
  }

  async post(endpoint, data) {
    return await this.request.post(endpoint, {
      data
    });
  }

  async put(endpoint, data) {
    return await this.request.put(endpoint, {
      data
    });
  }

  async patch(endpoint, data) {
    return await this.request.patch(endpoint, {
      data
    });
  }

  async delete(endpoint) {
    return await this.request.delete(endpoint);
  }
}
