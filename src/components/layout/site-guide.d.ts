import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      /** The custom element that public/guide/guide.js defines. */
      "site-guide": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { page?: string; project?: string; status?: string };
    }
  }
}
