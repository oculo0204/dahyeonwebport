import Markdown, { type Components } from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';

interface MarkdownBodyProps {
  markdown: string;
}

const isExternal = (href?: string) => !!href && /^https?:\/\//.test(href);

/** 마크다운 요소별 스타일(토큰만 사용) */
const components: Components = {
  h1: ({ children }) => <h2 className="mt-ds-xl text-h1 font-bold text-text-primary first:mt-0">{children}</h2>,
  h2: ({ children }) => <h2 className="mt-ds-xl text-h1 font-bold text-text-primary first:mt-0">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-ds-lg text-h2 font-semibold text-text-primary first:mt-0">{children}</h3>,
  h4: ({ children }) => <h4 className="mt-ds-lg text-body-lg font-bold text-text-accent first:mt-0">{children}</h4>,
  p: ({ children }) => <p className="text-body-lg leading-[1.7] font-light text-text-primary">{children}</p>,
  strong: ({ children }) => <strong className="font-bold text-text-secondary">{children}</strong>,
  a: ({ href, children }) => (
    <a
      href={href}
      {...(isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="text-text-accent underline underline-offset-4 hover:text-text-secondary">
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="flex list-disc flex-col gap-ds-xs pl-ds-lg text-body-lg font-light text-text-primary">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="flex list-decimal flex-col gap-ds-xs pl-ds-lg text-body-lg font-light text-text-primary">
      {children}
    </ol>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-border-accent pl-ds-md text-text-secondary">{children}</blockquote>
  ),
  hr: () => <hr className="my-ds-lg border-border-default/30" />,
  img: ({ src, alt }) => (
    <img src={typeof src === 'string' ? src : undefined} alt={alt ?? ''} loading="lazy" className="w-full rounded-md" />
  ),
  code: ({ children }) => (
    <code className="rounded-sm bg-bg-thumbnail px-ds-2xs text-body-md text-text-secondary">{children}</code>
  ),
};

/**
 * 프로젝트 본문 렌더링. HTML은 그대로 넣지 않고 rehype-sanitize로 정리한다.
 * (GitHub에 끌어다 놓은 이미지의 <img> 태그는 5단계 빌드 스크립트가 마크다운 이미지로 바꿔 둔다)
 */
export default function MarkdownBody({ markdown }: MarkdownBodyProps) {
  return (
    <div className="flex flex-col gap-ds-md">
      <Markdown rehypePlugins={[rehypeSanitize]} components={components}>
        {markdown}
      </Markdown>
    </div>
  );
}
