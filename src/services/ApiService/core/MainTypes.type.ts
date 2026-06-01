type ReqResType<Request, Response> = {
  request: Request;
  response: Response;
};

type Get = {
  params?: string;
  asText?: boolean;
};

type PPDData = {
  [key: string]: any;
};

type GetRequestWithAbort<ReturnPromiseType> = {
  promise: Promise<ReturnPromiseType>;
  abortController: AbortController;
};

export type { Get, GetRequestWithAbort, PPDData, ReqResType };
