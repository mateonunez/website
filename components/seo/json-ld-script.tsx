import type { Thing, WithContext } from 'schema-dts';
import { createJSONLD } from '@/lib/seo/json-ld';

interface JsonLdScriptProps<T extends Thing> {
  data: WithContext<T>;
}

export function JsonLdScript<T extends Thing>({ data }: JsonLdScriptProps<T>) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: createJSONLD escapes HTML delimiters.
      dangerouslySetInnerHTML={{ __html: createJSONLD(data) }}
    />
  );
}
