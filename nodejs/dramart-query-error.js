export function needsLogoutCheck(error) {
  return error?.status === 502 || error?.code === 'ETIMEDOUT' || error?.name === 'TimeoutError'
    || /\bHTTP\s+502\b|\b(?:timeout(?:error)?|timed out|ERR_(?:CONNECTION_)?TIMED_OUT)\b|超时/i.test(String(error));
}
