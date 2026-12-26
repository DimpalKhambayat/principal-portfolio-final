import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MEDIA, VISION_PILLARS } from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';

export function VisionPage() {
  return (
    <div>
      <PageHeader
        kicker="Academic Vision"
        title="Educating with Purpose, Clarity & Compassion"
        subtitle="A seven-pillar educational framework imagining how higher education institutions can remain deeply human, intellectually rigorous, and responsive to evolving futures."
      />

      {/* Visual Anchor Band */}
      <section className="border-b border-[#E3D9EE] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <div className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#F8F4FB] p-3 shadow-sm">
            <EditorialImage
              src={MEDIA.lectureHall}
              alt="Contemporary academic auditorium with curved oak acoustic walls and terraced seating illuminated by skylights."
              figureNumber="Fig. 03"
              caption="Conceptual symposium hall illustrating spaces designed for collective listening, debate, and shared inquiry."
              aspectClassName="aspect-[16/8]"
            />
          </div>
        </div>
      </section>

      {/* Seven Core Pillars with Soft Lilac & Rose-Gold Accents */}
      <section className="border-b border-[#E3D9EE] bg-[#F8F4FB]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Core Educational Pillars
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium text-[#563477]">
              Seven Commitments Guiding Learning
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#574868]">
              Illustrative framework articulated for this fictional academic leadership portfolio.
            </p>
          </div>

          <div className="space-y-6">
            {VISION_PILLARS.map((pillar, index) => {
              const accentBorder =
                index % 2 === 0 ? 'border-t-[#A98BCB]' : 'border-t-[#C58B91]';
              const indexColor =
                index % 2 === 0 ? 'text-[#563477]' : 'text-[#9C5E66]';
              const bulletColor =
                index % 2 === 0 ? 'bg-[#A98BCB]' : 'bg-[#C58B91]';

              return (
                <article
                  key={pillar.number}
                  className={`grid grid-cols-1 gap-6 rounded-xl border border-[#E3D9EE] border-t-2 ${accentBorder} bg-[#FFFFFF] p-6 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8 lg:grid-cols-12 lg:gap-10`}
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-baseline gap-3 text-xs text-[#574868]">
                      <span
                        className={`font-numeric text-sm font-semibold tracking-wide ${indexColor}`}
                      >
                        {pillar.number}.
                      </span>
                      <span className="font-medium text-[#563477]">{pillar.kicker}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-[28px] font-medium leading-tight text-[#563477]">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="max-w-2xl text-[15px] leading-[1.75] text-[#30263B]">
                      {pillar.summary}
                    </p>
                    <ul className="mt-5 grid grid-cols-1 gap-3 border-t border-[#E3D9EE] pt-4 text-xs leading-relaxed text-[#574868] sm:grid-cols-3">
                      {pillar.practices.map((practice) => (
                        <li key={practice} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${bulletColor}`}
                          />
                          <span>{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Future of Education */}
      <section className="bg-[#563477] text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#DFCEEE]">
                Manifesto · Looking Forward
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] font-medium leading-[1.08] text-[#FFFFFF]">
                The Future of Education
              </h2>
              <div className="mt-6 flex items-center gap-2" aria-hidden="true">
                <span className="h-[2px] w-14 rounded-full bg-[#C58B91]" />
                <span className="h-[2px] w-7 rounded-full bg-[#A98BCB]" />
              </div>
              <div className="mt-7 space-y-5 text-[15px] leading-[1.85] text-[#EFE8F6] sm:text-base">
                <p>
                  The future of education belongs neither solely to tradition nor uncritically to
                  technology. It belongs to thoughtful learning communities that unite enduring
                  intellectual habits—reading closely, questioning fairly, collaborating with
                  humility—with the fluency required by rapidly evolving tools and disciplines.
                </p>
                <p>
                  In the decades ahead, a graduate’s greatest strength will be the capacity to
                  keep learning with integrity: discerning signal from noise, listening across
                  cultures, applying knowledge ethically, and building institutions worthy of
                  public trust.
                </p>
              </div>
            </div>

            <div className="border-t border-[#A98BCB]/40 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <blockquote className="font-serif text-2xl italic leading-relaxed text-[#FFFFFF] sm:text-[26px]">
                “To educate well is to honour who a student is today while quietly widening the
                horizon of who they might become.”
              </blockquote>
              <p className="mt-5 text-xs text-[#E7DCF2]">
                Illustrative reflection · Dr. Rhea Kapoor (Fictional Profile)
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/leadership"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#C58B91] px-6 py-3 text-sm font-semibold text-[#30263B] shadow-sm transition-colors hover:bg-[#D29AA0]"
                >
                  <span>See Leadership in Action</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
