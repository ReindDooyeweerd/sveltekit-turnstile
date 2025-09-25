export interface TurnstileComponent {
  reset: () => void;
}

export interface TurnstileValidationResult {
  "error-codes"?: string[];
  action?: string;
  cdata?: string;
  challenge_ts?: string;
  hostname?: string;
  success: boolean;
}

export interface TurnstileValidationOptions {
  remoteip?: string;
  secretKey: string;
  token: string;
}

export interface TurnstileInstance {
  getResponse: (widgetId?: string) => string | undefined;
  isExpired: (widgetId?: string) => boolean;
  remove: (widgetId: string) => void;
  render: (
    container: string | HTMLElement,
    options: TurnstileOptions
  ) => string;
  reset: (widgetId?: string) => void;
}

export interface TurnstileOptions {
  "error-callback"?: (errorCode?: string) => void;
  "expired-callback"?: () => void;
  "refresh-expired"?: "auto" | "manual" | "never";
  "response-field-name"?: string;
  "response-field"?: boolean;
  "retry-interval"?: number;
  "timeout-callback"?: () => void;
  appearance?: "always" | "execute" | "interaction-only";
  callback?: (token: string) => void;
  execution?: "render" | "execute";
  language?: string;
  retry?: "auto" | "never";
  sitekey: string;
  size?: "normal" | "compact";
  tabindex?: number;
  theme?: "light" | "dark" | "auto";
}

export interface TurnstileProps {
  onError?: (errorCode: string) => void;
  onExpired?: () => void;
  onSuccess?: (token: string) => void;
  onTimeout?: () => void;
  responseFieldName?: string;
  sitekey: string;
  size?: "normal" | "compact";
  theme?: "light" | "dark" | "auto";
}

declare global {
  interface Window {
    turnstile?: TurnstileInstance;
  }
}
