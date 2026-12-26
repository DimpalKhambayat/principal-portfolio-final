import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  LEADERSHIP_DOMAINS,
  LEADERSHIP_INITIATIVES,
  type LeadershipDomainKey,
  type LeadershipInitiative,
  MEDIA,
} from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';
import { EditorialImage } from '../components/EditorialImage';

const FILTER_OPTIONS: LeadershipDomainKey[] = [
  'All',
  ...LEADERSHIP_DOMAINS.map((domain) => domain.title),
];

export function LeadershipPage() {
  const [activeDomain, setActiveDomain] = useState<LeadershipDomainKey>('All');
  const [selectedInitiative, setSelectedInitiative] =
    useState<LeadershipInitiative | null>(null);

  useEffect(() => {
    if (!selectedInitiative) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedInitiative(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedInitiative]);

  const filteredInitiatives =
    activeDomain === 'All'
      ? LEADERSHIP_INITIATIVES
      : LEADERSHIP_INITIATIVES.filter((item) => item.domain === activeDomain);

  return (
    <div>
      <PageHeader
        kicker="Institutional Leadership"
        title="Leadership in Practice"
        subtitle="Six interconnected areas of academic stewardship paired with illustrative flagship initiatives designed for faculty empowerment, student voice, and institutional care."
      />

      {/* Six Leadership Domains */}
      <section className="border-b border-[#E3D9EE] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Six Focus Areas
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium text-[#563477]">
              Domains of Academic Leadership
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP_DOMAINS.map((domain, index) => (
              <div
                key={domain.title}
                className="flex flex-col rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#F8F4FB] p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <span className="font-numeric text-sm font-semibold tracking-wide text-[#C58B91]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#563477]">
                  {domain.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-[#574868]">
                  {domain.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveDomain(domain.title);
                    document
                      .getElementById('initiatives-section')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#563477] underline decoration-[#C58B91] decoration-2 underline-offset-4 transition-colors hover:text-[#43275F]"
                >
                  <span>View related initiative</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting Editorial Photo Spread */}
      <section className="border-b border-[#E3D9EE] bg-[#F1EAF8]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 lg:gap-10 lg:px-10">
          <div className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#C58B91] bg-[#FFFFFF] p-3 shadow-sm">
            <EditorialImage
              src={MEDIA.studentsForum}
              alt="Indian students collaborating during a seminar discussion in a sunlit glass pavilion."
              figureNumber="Fig. 04"
              caption="Conceptual student leadership dialogue encouraging active listening and collaborative problem solving."
              aspectClassName="aspect-[4/3]"
            />
          </div>
          <div className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#C58B91] bg-[#FFFFFF] p-3 shadow-sm">
            <EditorialImage
              src={MEDIA.facultyResearch}
              alt="Faculty members discussing research diagrams and educational planning around a light timber table."
              figureNumber="Fig. 05"
              caption="Conceptual faculty mentorship and interdisciplinary research planning studio."
              aspectClassName="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Illustrative Initiatives with Interactive Filter */}
      <section id="initiatives-section" className="scroll-mt-20 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-6 border-b border-[#E3D9EE] pb-8">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#563477]">
                  Illustrative Institutional Programmes
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-medium text-[#563477]">
                  Six Signature Initiatives
                </h2>
              </div>
              <p className="text-xs text-[#574868]">
                Conceptual programmes created for this fictional portfolio
              </p>
            </div>

            {/* Functional Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter initiatives by leadership domain"
            >
              {FILTER_OPTIONS.map((option) => {
                const selected = activeDomain === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveDomain(option)}
                    aria-pressed={selected}
                    className={`min-h-[38px] whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[#563477] bg-[#563477] text-[#FFFFFF] shadow-xs'
                        : 'border-[#E3D9EE] bg-[#F8F4FB] text-[#574868] hover:border-[#A98BCB] hover:text-[#563477]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredInitiatives.map((initiative) => (
              <article
                key={initiative.id}
                className="flex h-full flex-col rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
              >
                <EditorialImage
                  src={MEDIA[initiative.imageKey]}
                  alt={initiative.title}
                  aspectClassName="aspect-[4/3]"
                  objectPositionClassName={
                    initiative.imageKey === 'heroPortrait'
                      ? 'object-[50%_18%]'
                      : 'object-center'
                  }
                  className="mb-5"
                />
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#574868]">
                  <span className="font-numeric font-semibold text-[#563477]">
                    {initiative.number}
                  </span>
                  <span aria-hidden="true" className="text-[#C58B91]">·</span>
                  <span>{initiative.domain}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#563477]">
                  {initiative.title}
                </h3>
                <p className="mt-1 text-xs italic text-[#574868]">
                  Focus: {initiative.audience}
                </p>
                <p className="mt-3 flex-1 text-sm leading-[1.7] text-[#30263B]">
                  {initiative.summary}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedInitiative(initiative)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#563477] underline decoration-[#C58B91] decoration-2 underline-offset-4 transition-colors hover:text-[#43275F]"
                >
                  <span>Read full brief</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Initiative Detail Modal */}
      {selectedInitiative && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#30263B]/65 p-4 backdrop-blur-[2px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="initiative-modal-title"
          onClick={() => setSelectedInitiative(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E3D9EE] border-t-4 border-t-[#A98BCB] bg-[#FFFFFF] p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E3D9EE] pb-4">
              <div>
                <p className="text-xs font-medium text-[#563477]">
                  <span className="font-numeric">{selectedInitiative.number}</span> · {selectedInitiative.domain} · Illustrative Programme
                </p>
                <h3
                  id="initiative-modal-title"
                  className="mt-1.5 font-serif text-3xl font-medium leading-tight text-[#563477]"
                >
                  {selectedInitiative.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInitiative(null)}
                aria-label="Close initiative brief"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3D9EE] text-[#30263B] transition-colors hover:border-[#C58B91] hover:bg-[#EEDEE0]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <p className="text-xs text-[#574868]">
                Primary audience:{' '}
                <span className="font-semibold text-[#563477]">
                  {selectedInitiative.audience}
                </span>
              </p>
              <p className="text-[15px] leading-[1.8] text-[#30263B]">
                {selectedInitiative.fullBrief}
              </p>

              <div className="border-t border-[#E3D9EE] pt-5">
                <h4 className="font-serif text-xl font-medium text-[#563477]">
                  Illustrative Objectives
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#30263B]">
                  {selectedInitiative.objectives.map((objective) => (
                    <li key={objective} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C58B91]"
                      />
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="rounded-lg border border-[#E3D9EE] bg-[#F8F4FB] px-4 py-3 text-xs leading-relaxed text-[#574868]">
                This programme brief is fictional and created for an educational incubation
                project. It does not represent an active programme at a real-world college or
                university.
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedInitiative(null)}
                className="min-h-[42px] rounded-lg bg-[#563477] px-6 py-2 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#43275F]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
