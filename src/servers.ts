import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://api.airwallex.com")) },
  secondary: { baseUrl: s.of(s.defaulted(s.string(), "https://api-demo.airwallex.com")) },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    secondary: resolveBaseUrl(secondaryServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl) };
}
