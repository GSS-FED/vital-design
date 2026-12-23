import { Pre } from 'fumadocs-ui/components/codeblock';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { ComponentProps } from 'react';
import { CodeBlockCommand } from './CodeBlockCommand';
import { DocsCodeBlock } from './DocsCodeBlock';

const FumadocsPre = defaultMdxComponents.pre;

type PreProps = ComponentProps<'pre'> & {
  'data-raw'?: string;
  'data-language'?: string;
  'data-npm'?: string;
  'data-pnpm'?: string;
  'data-yarn'?: string;
  'data-bun'?: string;
};

export function MdxPre({
  'data-language': language,
  'data-raw': raw,
  'data-npm': dataNpm,
  'data-pnpm': dataPnpm,
  'data-yarn': dataYarn,
  'data-bun': dataBun,
  ...rest
}: PreProps) {
  if (dataNpm) {
    return (
      <CodeBlockCommand
        __npm__={dataNpm}
        __pnpm__={dataPnpm}
        __yarn__={dataYarn}
        __bun__={dataBun}
      />
    );
  }

  if (raw) {
    return (
      <DocsCodeBlock {...rest} language={language} source={raw}>
        <Pre>{rest.children}</Pre>
      </DocsCodeBlock>
    );
  }

  return <FumadocsPre {...rest} />;
}
