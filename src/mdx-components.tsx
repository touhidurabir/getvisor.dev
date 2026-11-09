import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { Faq, Q } from "@/components/docs/Faq";
import { MenuBarIcons } from "@/components/docs/MenuBar";
import { Note } from "@/components/docs/Note";
import { Shot } from "@/components/docs/Shot";
import { Table } from "@/components/docs/Table";
import { slugify, textOf } from "@/docs/slug";
import { withVersion } from "@/docs/version";

/**
 * How the docs' Markdown renders. Most styling is plain CSS on the content
 * column (DocsShell.module.css); these add behaviour: heading ids, the code
 * block's Copy button, client-side links, and the version in file names.
 * Note, Table, Faq / Q, Shot (a screenshot) and the menu-bar icons are
 * available in every .mdx file without an import.
 */

function H2({ children }: { children?: ReactNode }) {
  return <h2 id={slugify(textOf(children))}>{children}</h2>;
}

function H3({ children }: { children?: ReactNode }) {
  return <h3 id={slugify(textOf(children))}>{children}</h3>;
}

function A({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}

function Code({ children, ...rest }: ComponentPropsWithoutRef<"code">) {
  return <code {...rest}>{typeof children === "string" ? withVersion(children) : children}</code>;
}

/** Fenced code: ```sh for commands (shown with a $ prompt), anything else for files. */
function Pre({ children }: ComponentPropsWithoutRef<"pre">) {
  if (isValidElement<{ className?: string; children?: ReactNode }>(children)) {
    const lang = (children.props.className ?? "").replace(/^language-/, "");
    const code = textOf(children.props.children).replace(/\n$/, "");
    return <CodeBlock code={withVersion(code)} lang={lang} />;
  }
  return <pre>{children}</pre>;
}

const components: MDXComponents = {
  h2: H2,
  h3: H3,
  a: A,
  code: Code,
  pre: Pre,
  Note,
  Table,
  Faq,
  Q,
  MenuBarIcons,
  Shot,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
