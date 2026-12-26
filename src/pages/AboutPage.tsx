import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CAREER_TIMELINE,
  EDUCATION_RECORDS,
  MEDIA,
  PHILOSOPHY_TENETS,
  PROFILE,
} from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';

export function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="About the Principal"
        title={`About ${PROFILE.name}`}
        subtitle={`An illustrative leadership profile chronicling ${PROFILE.experience} of fictional academic service, educator mentorship, and institutional stewardship at ${PROFILE.institution}.`}
        notice={PROFILE.illustrativeNotice}
      />

      {/* Professional Introduction & Principal Portrait */}
      <section className="border-b border-[#E3D9EE] bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Professional Introduction
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.15] text-[#563477]">
              Grounded in teaching, guided by institutional purpose.
            </h2>
            <div className="mt-5 flex items-center gap-2" aria-hidden="true">
              <span className="h-[2px] w-12 rounded-full bg-[#C58B91]" />
              <span className="h-[2px] w-6 rounded-full bg-[#A98BCB]" />
            </div>
            <div className="mt-6 max-w-2xl space-y-5 text-[15px] leading-[1.8] text-[#30263B]">
              <p>
                Dr. Rhea Kapoor is envisioned as an approachable, reflective academic leader
                whose career evolved directly from the classroom. Beginning as an Assistant
                Professor in 2010 within this fictional biography, her trajectory highlights how
                sustained teaching experience deepens institutional leadership.
              </p>
              <p>
                Across coordinator, Vice Principal, and Principal responsibilities, her
                illustrative profile emphasizes patient consensus-building, clear academic
                communication, and structures that allow both learners and faculty members to
                flourish without losing sight of core human values.
              </p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
            <div className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#C58B91] bg-[#F8F4FB] p-3 shadow-sm">
              <EditorialImage
                src={MEDIA.heroPortrait}
                alt="Portrait of Dr. Rhea Kapoor, Principal of Veyra Institute of Academic Excellence, seated at her desk."
                figureNumber="Fig. 02"
                caption="Principal Dr. Rhea Kapoor — illustrative portrait for this fictional academic leadership portfolio."
                aspectClassName="aspect-[1199/1312]"
                objectPositionClassName="object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Educational Background */}
      <section className="border-b border-[#E3D9EE] bg-[#F1EAF8]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Academic Foundation · Illustrative Credentials
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium text-[#563477]">
              Educational Background
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#574868]">
              The qualifications below are fictional entries created solely to demonstrate the
              structure of an academic leadership biography.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EDUCATION_RECORDS.map((edu) => (
              <div
                key={edu.index}
                className="flex flex-col rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] p-6 shadow-sm"
              >
                <span className="font-numeric text-sm font-semibold tracking-wide text-[#C58B91]">
                  {edu.index}.
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#563477]">
                  {edu.degree}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#574868]">
                  {edu.focus}
                </p>
                <p className="mt-4 border-t border-[#E3D9EE] pt-3 text-xs italic text-[#563477]">
                  {edu.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Journey & Leadership Philosophy */}
      <section className="border-b border-[#E3D9EE] bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Academic Journey
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-[1.15] text-[#563477]">
              From classroom dialogue to institutional vision.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#30263B]">
              In this illustrative career arc, every transition broadened the circle of
              responsibility: from mentoring individual seminar cohorts, to aligning
              programmes across faculties, to shaping institutional environments where
              academic rigour and empathy reinforce one another.
            </p>
            <div className="mt-8 rounded-xl border border-[#E3D9EE] bg-[#F8F4FB] p-6 shadow-xs">
              <div className="mb-3 h-[2px] w-10 rounded-full bg-[#C58B91]" aria-hidden="true" />
              <blockquote className="font-serif text-xl italic leading-relaxed text-[#563477]">
                “Institutions thrive when leadership protects space for deep thinking, honest
                feedback, and generous mentorship.”
              </blockquote>
              <p className="mt-3 text-xs text-[#574868]">
                Illustrative guiding reflection · {PROFILE.name}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Leadership Philosophy
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] font-medium leading-[1.15] text-[#563477]">
              Four Principles of Academic Stewardship
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PHILOSOPHY_TENETS.map((tenet) => (
                <div
                  key={tenet.number}
                  className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] p-6 shadow-sm"
                >
                  <p className="font-numeric text-sm font-semibold tracking-wide text-[#C58B91]">
                    {tenet.number}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#563477]">
                    {tenet.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-[#574868]">
                    {tenet.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sophisticated Royal Violet Timeline with Rose-Gold Milestone Markers */}
      <section className="bg-[#F8F4FB]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 border-b border-[#E3D9EE] pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#563477]">
                Illustrative Career Timeline
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium text-[#563477]">
                Professional Experience
              </h2>
            </div>
            <p className="text-xs text-[#574868]">
              Fictional progression spanning 2010 to Present
            </p>
          </div>

          <ol className="relative mt-12 space-y-10 before:hidden md:before:absolute md:before:top-2 md:before:bottom-2 md:before:left-[184px] md:before:block md:before:w-[2px] md:before:bg-[#563477]">
            {CAREER_TIMELINE.map((stage) => (
              <li
                key={stage.period}
                className="relative grid grid-cols-1 gap-4 md:grid-cols-[160px_1fr] md:gap-12"
              >
                <div className="md:pt-[29px] md:text-right">
                  <span className="font-numeric text-sm font-semibold tracking-normal text-[#563477]">
                    {stage.period}
                  </span>
                </div>

                <div className="relative rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] p-6 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8">
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:top-8 md:-left-[31px] md:block md:h-3.5 md:w-3.5 md:rounded-full md:border-2 md:border-[#FFFFFF] md:bg-[#C58B91] md:shadow-xs"
                  />
                  <p className="text-xs font-medium text-[#563477]">{stage.institution}</p>
                  <h3 className="mt-1 font-serif text-2xl font-medium text-[#30263B] sm:text-[26px]">
                    {stage.role}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[#30263B]">
                    {stage.summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#E3D9EE] pt-4 text-xs leading-relaxed text-[#574868] sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                    {stage.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C58B91]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3D9EE] pt-8">
            <p className="text-sm text-[#574868]">
              Continue exploring how this illustrative background informs institutional strategy.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/vision"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#563477] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#43275F]"
              >
                <span>Academic Vision</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/leadership"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border-2 border-[#C58B91] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#30263B] transition-colors hover:bg-[#C58B91]"
              >
                <span>Leadership Initiatives</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
