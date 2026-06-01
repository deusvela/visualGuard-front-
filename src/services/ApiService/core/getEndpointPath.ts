const getEndpointPath = (
  baseUrl: string,
  path: string,
  endpoint: string = ''
): string => {
  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');
  const normalizedPath = path.replace(/^\/|\/$/g, '');
  const normalizedEndpoint = endpoint.replace(/^\/|\/$/g, '');

  if (!normalizedEndpoint) {
    return `${normalizedBaseUrl}/${normalizedPath}`;
  }

  return `${normalizedBaseUrl}/${normalizedPath}/${normalizedEndpoint}`;
};

export { getEndpointPath };
