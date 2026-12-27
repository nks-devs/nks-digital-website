/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Form endpoint for enquiries (e.g. Formspree, Web3Forms or a Cloudflare Pages Function). */
  readonly PUBLIC_CONTACT_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
