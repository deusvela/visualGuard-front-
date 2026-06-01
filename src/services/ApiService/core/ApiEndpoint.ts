import { Get, GetRequestWithAbort, PPDData } from '@api/core/MainTypes.type.ts';

export class ApiEndpoint<Res = null> {
  protected readonly endpoint: string;
  protected readonly headers?: RequestInit['headers'];

  constructor(endpoint: string, headers?: RequestInit['headers']) {
    this.endpoint = endpoint;
    this.headers = headers;
  }

  public get({ params, asText }: Get = {}): GetRequestWithAbort<Res> {
    const abortController = new AbortController();

    const url = this.buildUrl(params);

    const promise = fetch(url, {
      method: 'GET',
      headers: this.headers,
      signal: abortController.signal,
    }).then((response) => this.handleResponse(response, asText));

    return {
      promise,
      abortController,
    };
  }

  public post(
    params: PPDData | FormData,
    isForm: boolean = false,
    queryParams?: string
  ): Promise<Res> {
    return this.sendRequest('POST', params, isForm, queryParams);
  }

  public delete(data?: PPDData, queryParams?: string): Promise<Res> {
    return this.sendRequest('DELETE', data, false, queryParams);
  }

  public put(
    params: PPDData | FormData,
    isForm: boolean = false,
    queryParams?: string
  ): Promise<Res> {
    return this.sendRequest('PUT', params, isForm, queryParams);
  }

  public patch(
    params: PPDData | FormData,
    isForm: boolean = false,
    queryParams?: string
  ): Promise<Res> {
    return this.sendRequest('PATCH', params, isForm, queryParams);
  }

  private sendRequest(
    method: 'POST' | 'DELETE' | 'PUT' | 'PATCH',
    params?: PPDData | FormData,
    isForm: boolean = false,
    queryParams?: string
  ): Promise<Res> {
    const url = this.buildUrl(queryParams);

    return fetch(url, {
      method,
      headers: this.getPreparedHeaders(isForm),
      body: this.getPreparedBody(params, isForm),
    }).then((response) => this.handleResponse(response));
  }

  private buildUrl(params?: string): string {
    if (!params) {
      return this.endpoint;
    }

    return `${this.endpoint}?${params}`;
  }

  private getPreparedHeaders(isForm: boolean): RequestInit['headers'] {
    if (isForm) {
      return this.headers;
    }

    return {
      'Content-Type': 'application/json',
      ...this.headers,
    };
  }

  private getPreparedBody(
    params?: PPDData | FormData,
    isForm: boolean = false
  ): BodyInit | undefined {
    if (!params) {
      return undefined;
    }

    if (isForm) {
      return params as FormData;
    }

    return JSON.stringify(params);
  }

  private async handleResponse(
    response: Response,
    asText?: boolean
  ): Promise<Res> {
    if (!response.ok) {
      const errorMessage = await this.getErrorMessage(response);

      throw new Error(errorMessage);
    }

    if (response.status === 204) {
      return null as Res;
    }

    if (asText) {
      return response.text() as Promise<Res>;
    }

    return response.json() as Promise<Res>;
  }

  private async getErrorMessage(response: Response): Promise<string> {
    try {
      const data = await response.json();

      if (typeof data?.message === 'string') {
        return data.message;
      }

      if (typeof data?.detail === 'string') {
        return data.detail;
      }

      return `Ошибка запроса: ${response.status}`;
    } catch {
      return `Ошибка запроса: ${response.status}`;
    }
  }
}
