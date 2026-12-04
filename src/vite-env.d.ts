/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_FB_APIKEY: string;
  readonly VITE_APP_FB_AUTHDOMAIN: string;
  readonly VITE_APP_FB_PROJECTID: string;
  readonly VITE_APP_FB_STORAGEBUCKET: string;
  readonly VITE_APP_FB_MESSAGINGSENDERID: string;
  readonly VITE_APP_FB_APPID: string;
  readonly VITE_APP_FB_MEASUREMENTID: string;
  readonly VITE_APP_ADMIN_EMAIL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
