import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  HOME_HIGHLIGHTS,
  LEADERSHIP_INITIATIVES,
  MEDIA,
  PROFILE,
} from '../data/portfolioData';
import { EditorialImage } from '../components/EditorialImage';

export function HomePage() {
  const featuredInitiatives = LEADERSHIP_INITIATIVES.slice(0, 3);

  return (
    <div>
      {/* Split-Screen Hero */}
      <section className="border-b border-[#E3D9EE] bg-[#F8F4FB]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:col-span-7 lg:py-20 lg:pr-14 lg:pl-10">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              {PROFILE.designation} · Fictional Academic Leadership Portfolio
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.8rem,5.4vw,4.5rem)] font-medium leading-[1.04] tracking-tight text-[#563477]">
              {PROFILE.name}
            </h1>
            <p className="mt-3 text-base font-medium text-[#30263B] sm:text-lg">
              {PROFILE.institution}
            </p>

            <div className="mt-6 flex items-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-14 rounded-full bg-[#C58B91]" />
              <span className="h-[2px] w-7 rounded-full bg-[#A98BCB]" />
            </div>

            <p className="mt-6 font-serif text-2xl italic leading-snug text-[#563477] sm:text-[26px]">
              “{PROFILE.tagline}”
            </p>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#574868] sm:text-base">
              {PROFILE.shortIntro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#563477] px-6 py-3 text-sm font-medium text-[#FFFFFF] shadow-sm transition-all duration-200 hover:bg-[#43275F] hover:shadow-md"
              >
                <span>Explore Profile</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/vision"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-[#C58B91] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#30263B] shadow-xs transition-all duration-200 hover:bg-[#C58B91] hover:text-[#30263B]"
              >
                <span>Academic Vision</span>
              </Link>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="flex flex-col justify-center bg-[#F1EAF8] px-5 py-10 sm:px-8 sm:py-12 lg:col-span-5 lg:border-l lg:border-[#E3D9EE] lg:px-8 lg:py-14 xl:px-10">
            <figure className="mx-auto w-full max-w-[460px] lg:max-w-none">
              <div className="relative overflow-hidden rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#C58B91] bg-[#FFFFFF] p-2.5 shadow-sm sm:p-3">
                <div className="aspect-[1199/1312] w-full overflow-hidden rounded-lg bg-[#F1EAF8]">
                  <img
                    src={MEDIA.heroPortrait}
                    alt="Portrait of Dr. Rhea Kapoor, Principal of Veyra Institute of Academic Excellence, seated at her office desk."
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#DFD3EB] pt-2.5 text-[11px] leading-relaxed text-[#574868]">
                <span className="font-semibold text-[#563477]">{PROFILE.name}</span>
                <span className="text-right font-serif text-xs italic">
                  Illustrative portrait · Fictional academic portfolio
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Full-Width Statistics Strip — Royal Violet with White Text & Rose Gold Highlights */}
      <section className="bg-[#563477] text-[#FFFFFF]" aria-labelledby="highlights-heading">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="highlights-heading"
              className="font-serif text-2xl font-medium text-[#FFFFFF]"
            >
              Illustrative Profile Highlights
            </h2>
            <p className="text-xs text-[#E7DCF2]">
              Fictional demonstration figures representing portfolio structure
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 border-t border-[#A98BCB]/40 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <p className="font-numeric text-xl font-semibold tracking-normal text-[#F0C6CA] sm:text-[22px]">
                  {item.figure}
                </p>
                <div className="h-[2px] w-8 rounded-full bg-[#C58B91]" aria-hidden="true" />
                <p className="pt-1 text-sm font-semibold text-[#FFFFFF]">{item.label}</p>
                <p className="text-xs leading-relaxed text-[#E7DCF2]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcoming Message from the Principal */}
      <section className="border-b border-[#E3D9EE] bg-[#F8F4FB]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-10 lg:py-24">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] p-3 shadow-sm">
              <EditorialImage
                src={MEDIA.campusLibrary}
                alt="Sunlit architectural atrium of a contemporary higher education library with tall arched windows."
                figureNumber="Fig. 01"
                caption="Conceptual campus library atrium illustrating an inviting atmosphere for reflection and scholarly dialogue."
                aspectClassName="aspect-[16/10]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Welcome Note · Office of the Principal
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] text-[#563477]">
              A Welcoming Message from the Principal
            </h2>
            <div className="mt-5 h-[2px] w-14 rounded-full bg-[#C58B91]" aria-hidden="true" />

            <div className="mt-7 max-w-2xl space-y-5 text-[15px] leading-[1.8] text-[#30263B] sm:text-base">
              <p className="editorial-dropcap">
                True academic institutions are remembered not merely for their buildings or
                calendars, but for the quality of attention they offer every learner who walks
                through their doors. Education is a shared human endeavour built on trust,
                curiosity, and patient mentorship.
              </p>
              <p>
                At Veyra Institute of Academic Excellence—a fictional institution imagined for
                this leadership portfolio—our guiding conviction is simple: strong institutions
                grow when educators feel supported to teach thoughtfully, students are encouraged
                to ask courageous questions, and inclusion shapes every decision.
              </p>
              <p>
                I invite you to explore this illustrative portfolio to learn about the academic
                vision, leadership tenets, and developmental initiatives that animate this
                educational model.
              </p>
            </div>

            <div className="mt-9 border-t border-[#E3D9EE] pt-5">
              <p className="font-serif text-xl font-semibold text-[#563477]">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs text-[#574868]">
                {PROFILE.designation}, {PROFILE.institution} (Fictional Profile)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Leadership Initiatives */}
      <section className="bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="flex flex-col gap-4 border-b border-[#E3D9EE] pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#563477]">
                Illustrative Programmes
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] text-[#563477]">
                Featured Leadership Initiatives
              </h2>
            </div>
            <Link
              to="/leadership"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#563477] underline decoration-[#C58B91] decoration-2 underline-offset-4 transition-colors hover:text-[#43275F]"
            >
              <span>View all six initiatives</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredInitiatives.map((item) => (
              <article
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <EditorialImage
                  src={MEDIA[item.imageKey]}
                  alt={item.title}
                  aspectClassName="aspect-[4/3]"
                  className="mb-5"
                />
                <p className="text-xs text-[#574868]">
                  <span className="font-numeric font-semibold text-[#563477]">{item.number}</span>
                  <span aria-hidden="true" className="mx-2 text-[#C58B91]">·</span>
                  <span>{item.domain}</span>
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#563477]">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#574868]">
                  {item.summary}
                </p>
                <Link
                  to="/leadership"
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#563477] transition-colors hover:text-[#9C5E66]"
                >
                  <span>Read initiative brief</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Royal Violet Vision Callout Banner */}
      <section className="bg-[#563477] text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-[#DFCEEE]">
                Academic Vision · Looking Ahead
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.12] text-[#FFFFFF]">
                Preparing thoughtful learners for a changing world.
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-[#EFE8F6]">
                Explore the seven foundational pillars—from student-centred inquiry and
                inclusive design to technology-enabled learning and industry collaboration—that
                define this fictional leadership vision.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
              <Link
                to="/vision"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C58B91] px-6 py-3 text-sm font-semibold text-[#30263B] shadow-sm transition-colors duration-200 hover:bg-[#D29AA0]"
              >
                <span>Read Academic Vision</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
