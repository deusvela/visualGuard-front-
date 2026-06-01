const dataUrlToFile = async (
  dataUrl: string,
  filename: string
): Promise<File> => {
  const response = await fetch(dataUrl);
  const blob = await response.blob();

  return new File([blob], filename, {
    type: blob.type || 'image/png',
  });
};

const captureVisibleTab = async (): Promise<File> => {
  if (!chrome?.tabs?.captureVisibleTab) {
    throw new Error('Chrome tabs API is not available');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    chrome.tabs.captureVisibleTab({ format: 'png' }, (capturedDataUrl) => {
      const error = chrome.runtime.lastError;

      if (error) {
        reject(new Error(error.message));
        return;
      }

      if (!capturedDataUrl) {
        reject(new Error('Screenshot was not captured'));
        return;
      }

      resolve(capturedDataUrl);
    });
  });

  return dataUrlToFile(dataUrl, 'screenshot.png');
};

export default captureVisibleTab;
