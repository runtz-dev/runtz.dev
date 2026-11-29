import Link from 'next/link';
import type { PointerEventHandler, ReactNode } from 'react';
import { WarpField } from './shaders';

export function WorkflowCard({ title, accent, body, children, href, external = false, onFocus, onPointerEnter, subtle = false }: {
  title: string;
  accent: string;
  body: string;
  children: ReactNode;
  href: string;
  external?: boolean;
  onFocus?: () => void;
  onPointerEnter?: PointerEventHandler<HTMLElement>;
  subtle?: boolean;
}) {
  return (
    <article onPointerEnter={onPointerEnter} className="rz-workflow-card relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#071222]/10 bg-[#f7fbff]/88 p-6 text-[#071222] rz-soft-shadow transition-[border-color,box-shadow] duration-300 hover:border-[#2f7eff]/45 hover:shadow-[0_18px_48px_-24px_rgba(47,126,255,0.35)] motion-reduce:transition-none dark:border-[#2c415c] dark:bg-[#0d1420]/90 dark:text-[#eaf4ff] dark:hover:border-[#6db5ff]/45 sm:p-8">
      <WarpField speed={subtle ? 0.25 : 0.5} className={subtle ? 'opacity-35 mask-[radial-gradient(100%_70%_at_100%_0%,#000,transparent_85%)] dark:opacity-45' : 'mask-[radial-gradient(120%_120%_at_92%_0%,#000,transparent_72%)]'} />
      <div className="relative z-10 flex flex-1 flex-col">
        <h3 className="max-w-xl text-3xl font-semibold leading-[1.15] xl:text-[34px]">
          <Link href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer noopener' : undefined} onFocus={onFocus} className="group/title inline-block max-w-full rounded-sm no-underline transition-colors duration-300 hover:text-[#245f9d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f7eff] motion-reduce:transition-none dark:hover:text-[#c9e3ff] dark:focus-visible:outline-[#6db5ff]">
            {title}{' '}<span className="block text-[#63758e] transition-colors duration-300 group-hover/title:text-[#3978ba] motion-reduce:transition-none dark:text-[#8da7c8] dark:group-hover/title:text-[#b8d9ff]">{accent}</span>
          </Link>
        </h3>
        <p className="mt-4 max-w-xl text-sm leading-6 text-[#53657d] dark:text-[#b8cbe4] sm:text-base sm:leading-7">{body}</p>
        <div className="mt-6 flex min-h-[300px] min-w-0 flex-1 flex-col">{children}</div>
      </div>
    </article>
  );
}
