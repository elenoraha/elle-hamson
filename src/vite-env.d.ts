/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DEMO_VFP?: string;
  readonly VITE_DEMO_WORDCHAIN?: string;
  readonly VITE_DEMO_SCOTT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
