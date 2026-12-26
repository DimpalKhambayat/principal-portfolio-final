import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  ACHIEVEMENTS_AND_MILESTONES,
  MILESTONE_CATEGORIES,
  type MilestoneCategory,
  PROFILE,
} from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';

export function AchievementsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<MilestoneCategory>('All');

  const visibleCategories =
    selectedCategory === 'All'
      ? MILESTONE_CATEGORIES.filter((category) => category !== 'All')
      : [selectedCategory];

  return (
    <div>
      <PageHeader
        kicker="Achievements & Milestones"
        title="Illustrative Milestones & Developmental Goals"
        subtitle="A structured overview of career milestones, academic contributions, leadership initiatives, institutional goals, and recognition placeholders designed for this fictional profile."
        notice="No real awards, publications, institutional rankings, accreditation results, or verified statistics are presented here. Every entry is clearly identified as an illustrative milestone, developmental goal, or fictional placeholder."
      />

      {/* Filter Toolbar & Grouped Archive */}
      <section className="border-b border-[#E3D9EE] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="border-b border-[#E3D9EE] pb-6">
            <p className="mb-3 text-xs font-semibold text-[#563477]">
              Browse by section
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter milestones by category"
            >
              {MILESTONE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`min-h-[38px] whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#563477] bg-[#563477] text-[#FFFFFF] shadow-xs'
                        : 'border-[#E3D9EE] bg-[#F8F4FB] text-[#574868] hover:border-[#A98BCB] hover:text-[#563477]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 space-y-16">
            {visibleCategories.map((category) => {
              const items = ACHIEVEMENTS_AND_MILESTONES.filter(
                (item) => item.category === category
              );

              return (
                <section key={category} aria-labelledby={`section-${category}`}>
                  <div className="mb-6 flex flex-col gap-1 border-b border-[#E3D9EE] pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                    <h2
                      id={`section-${category}`}
                      className="font-serif text-[28px] font-medium text-[#563477]"
                    >
                      {category}
                    </h2>
                    <span className="font-numeric text-xs font-medium text-[#563477]">
                      {items.length} illustrative {items.length === 1 ? 'entry' : 'entries'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] p-6 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-8"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#574868]">
                          <span className="font-numeric font-semibold text-[#563477]">
                            {item.timeframe}
                          </span>
                          <span aria-hidden="true" className="text-[#C58B91]">·</span>
                          <span>{item.kind}</span>
                        </div>
                        <h3 className="mt-2.5 font-serif text-2xl font-medium leading-snug text-[#563477]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-[1.75] text-[#574868]">
                          {item.description}
                        </p>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparency Commitment Strip */}
      <section className="bg-[#F1EAF8]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#C58B91] bg-[#FFFFFF] p-8 shadow-sm sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-[#563477]">
                Academic Integrity Note
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#563477]">
                Why these records are marked illustrative
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[#574868]">
                {PROFILE.name} and {PROFILE.institution} are fictional creations built for an
                educational incubation project. Rather than inventing citations, rankings, or
                real-world awards, this portfolio demonstrates how verified milestones can be
                presented with clarity and dignity.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#563477] px-6 py-3 text-sm font-medium text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#43275F]"
              >
                <span>Visit Contact Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
