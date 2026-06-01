type CreateBaselineFormDataParams = {
  file: File;
  pageUrl: string;
};

const createBaselineFormData = ({
  file,
  pageUrl,
}: CreateBaselineFormDataParams): FormData => {
  const formData = new FormData();

  formData.append('screenshot', file);
  formData.append('pageUrl', pageUrl);

  return formData;
};

export { createBaselineFormData };
