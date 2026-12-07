import { headers } from "next/headers";

const getServerCookie = async () => {
  const requestHeaders = await headers();
  return requestHeaders.get("cookie") ?? undefined;
};

const getResponseBody = async (response: Response) => {
  if ([204, 205, 304].includes(response.status)) {
    return undefined;
  }
  const contentType = response.headers.get("content-type") ?? "";
  return contentType.includes("application/json")
    ? response.json()
    : response.text();
};

export async function customFetch<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const requestUrl = new URL(url, process.env.NEXT_PUBLIC_API_URL);
  const requestHeaders = new Headers(options.headers);
  const cookie = await getServerCookie();

  if (cookie) {
    requestHeaders.set("cookie", cookie);
  }

  const response = await fetch(requestUrl, {
    ...options,
    headers: requestHeaders,
    credentials: "include",
  });

  const data = await getResponseBody(response);

  return { data, status: response.status, headers: response.headers } as T;
}
