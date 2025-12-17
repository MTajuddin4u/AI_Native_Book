'use client';

import React from 'react';

// Define custom MDX components for the book content
export const MDXComponents = {
  h1: ({ children, ...props }: React.HTMLProps<HTMLHeadingElement>) => (
    <h1 className="text-3xl font-bold mt-8 mb-4" {...props}>
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: React.HTMLProps<HTMLHeadingElement>) => (
    <h2 className="text-2xl font-bold mt-6 mb-3" {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: React.HTMLProps<HTMLHeadingElement>) => (
    <h3 className="text-xl font-semibold mt-4 mb-2" {...props}>
      {children}
    </h3>
  ),
  p: ({ children, ...props }: React.HTMLProps<HTMLParagraphElement>) => (
    <p className="mb-4 leading-relaxed" {...props}>
      {children}
    </p>
  ),
  a: ({ children, ...props }: React.HTMLProps<HTMLAnchorElement>) => (
    <a className="text-primary hover:underline" {...props}>
      {children}
    </a>
  ),
  ul: ({ children, ...props }: React.HTMLProps<HTMLUListElement>) => (
    <ul className="my-4 ml-6 list-disc space-y-2" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: React.HTMLProps<HTMLOListElement>) => (
    <ol className="my-4 ml-6 list-decimal space-y-2" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }: React.HTMLProps<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }: React.HTMLProps<HTMLElement>) => (
    <blockquote className="border-l-4 border-primary pl-4 italic my-4" {...props}>
      {children}
    </blockquote>
  ),
  code: ({ children, ...props }: React.HTMLProps<HTMLElement>) => (
    <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm" {...props}>
      {children}
    </code>
  ),
  pre: ({ children, ...props }: React.HTMLProps<HTMLPreElement>) => (
    <pre className="relative rounded bg-muted p-4 my-4 overflow-x-auto" {...props}>
      {children}
    </pre>
  ),
  strong: ({ children, ...props }: React.HTMLProps<HTMLSpanElement>) => (
    <strong className="font-bold" {...props}>
      {children}
    </strong>
  ),
  em: ({ children, ...props }: React.HTMLProps<HTMLSpanElement>) => (
    <em className="italic" {...props}>
      {children}
    </em>
  ),
  hr: ({ ...props }: React.HTMLProps<HTMLHRElement>) => (
    <hr className="my-6 border-border" {...props} />
  ),
};

// Export individual components for direct use if needed
export const H1 = MDXComponents.h1;
export const H2 = MDXComponents.h2;
export const H3 = MDXComponents.h3;
export const P = MDXComponents.p;
export const A = MDXComponents.a;
export const Ul = MDXComponents.ul;
export const Ol = MDXComponents.ol;
export const Li = MDXComponents.li;
export const Blockquote = MDXComponents.blockquote;
export const Code = MDXComponents.code;
export const Pre = MDXComponents.pre;
export const Strong = MDXComponents.strong;
export const Em = MDXComponents.em;
export const Hr = MDXComponents.hr;