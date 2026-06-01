import { ApiEndpointInjected } from '@api/core/ApiEndpointInjected.ts';
import { getEndpointPath } from '@api/core/getEndpointPath.ts';
import {
  BaselineStatusType,
  DeleteBaselineType,
  SaveBaselineType,
  ScanPageType,
} from '@api/groups/scan/req-res.types.ts';

export class Scan {
  public path: string = 'api/v1/scan';

  constructor(public baseUrl: string) {}

  public getEndpoint(endpoint: string): string {
    return getEndpointPath(this.baseUrl, this.path, endpoint);
  }

  public endpoints = () => {
    return {
      scanPage: (formData: FormData) => {
        return new ApiEndpointInjected<ScanPageType['response']>(
          this.getEndpoint('')
        ).post(formData, true);
      },
      saveBaseline: (data: FormData) => {
        return new ApiEndpointInjected<SaveBaselineType['response']>(
          this.getEndpoint('baseline')
        ).post(data, true);
      },
      getBaselineStatus: ({ pageUrl }: BaselineStatusType['request']) => {
        const params = new URLSearchParams();

        if (pageUrl) {
          params.append('pageUrl', pageUrl);
        }

        return new ApiEndpointInjected<BaselineStatusType['response']>(
          this.getEndpoint('baseline/status')
        ).get({ params: params.toString() });
      },
      deleteBaseline: ({ baselineId }: DeleteBaselineType['request']) => {
        return new ApiEndpointInjected<DeleteBaselineType['response']>(
          this.getEndpoint(`baseline/${baselineId}`)
        ).delete();
      },
    };
  };
}
