import { Get, GetRequestWithAbort, PPDData } from '@api/core/MainTypes.type.ts';
import { ApiEndpoint } from './ApiEndpoint';

export class ApiEndpointInjected<Res = null> extends ApiEndpoint<Res> {
  private readonly ignoreError: boolean = false;

  constructor(
    ...args: [...ConstructorParameters<typeof ApiEndpoint<Res>>, boolean?]
  ) {
    super(args[0], {
      ...args[1],
    });

    this.ignoreError = args[2] ?? false;
  }

  private injectPromiseReject(promise: Promise<Res>): Promise<Res> {
    if (this.ignoreError) {
      return promise;
    }

    return promise.catch((error: Error) => {
      if (!error.message) {
        throw error;
      }

      throw error;
    });
  }

  public get({ params, asText }: Get = {}): GetRequestWithAbort<Res> {
    const promiseInfo = super.get({ params, asText });

    return {
      ...promiseInfo,
      promise: this.injectPromiseReject(promiseInfo.promise),
    };
  }

  public async post(
    params: PPDData | FormData,
    isForm: boolean = false
  ): Promise<Res> {
    return this.injectPromiseReject(super.post(params, isForm));
  }

  public async delete(data?: PPDData): Promise<Res> {
    return this.injectPromiseReject(super.delete(data));
  }

  public async put(
    params: PPDData | FormData,
    isForm: boolean = false
  ): Promise<Res> {
    return this.injectPromiseReject(super.put(params, isForm));
  }

  public async patch(
    params: PPDData | FormData,
    isForm: boolean = false
  ): Promise<Res> {
    return this.injectPromiseReject(super.patch(params, isForm));
  }
}
