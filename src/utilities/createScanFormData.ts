import captureVisibleTab from '@utilities/captureVisibleTab.ts';
import { getActiveTab } from '@utilities/getActiveTab.ts';

type CreateScanFormDataResult = {
  formData: FormData;
  pageUrl: string;
};

const createScanFormData = async (): Promise<CreateScanFormDataResult> => {
  const screenshot = await captureVisibleTab();
  const activeTab = await getActiveTab();

  const pageUrl = activeTab?.url ?? 'unknown-page';

  const formData = new FormData();

  formData.append('screenshot', screenshot);
  formData.append('pageUrl', pageUrl);

  return {
    formData,
    pageUrl,
  };
};

export { createScanFormData };
