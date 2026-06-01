import { Scan } from './groups/scan/group.ts';

class ApiFactory {
  private static backendUrl: string =
    import.meta.env.VITE_API_URL ??
    (() => {
      throw new Error('API_URL is not defined');
    })();

  public static endpoints = {
    scan: new Scan(this.backendUrl).endpoints(),
  } as const;
}

const ApiClient = ApiFactory.endpoints;

export { ApiClient };
