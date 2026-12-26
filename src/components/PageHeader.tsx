import { ReactNode } from 'react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
  notice?: string;
  children?: ReactNode;
}

export function PageHeader({ kicker, title, subtitle, notice, children }: PageHeaderProps) {
  return (
    <section className="border-b border-[#E3D9EE] bg-[#F8F4FB]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-22">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#563477]">
            {kicker}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.06] tracking-tight text-[#563477]">
            {title}
          </h1>
          <div className="mt-6 flex items-center gap-2" aria-hidden="true">
            <span className="h-[2px] w-12 rounded-full bg-[#C58B91]" />
            <span className="h-[2px] w-6 rounded-full bg-[#A98BCB]" />
          </div>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-[#574868]">
            {subtitle}
          </p>
          {notice && (
            <p className="mt-5 max-w-2xl rounded-xl border border-[#E3D9EE] bg-[#FFFFFF] px-5 py-3.5 text-[13px] leading-relaxed text-[#574868] shadow-xs">
              <span className="font-semibold text-[#563477]">Editorial Note: </span>
              {notice}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
