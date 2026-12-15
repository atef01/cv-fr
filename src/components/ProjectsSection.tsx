import React, { useState } from 'react';
import { Rocket, ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Language, personalProjectsByLang, professionalProjectsByLang, uiTranslations } from '../data/cvData';
import { Project } from '../types';

interface ProjectsSectionProps {
  lang: Language;
  selectedTechFilter: string | null;
  onSelectTechFilter: (tech: string) => void;
}

const PROJECT_CARD_VARIANTS = {
  personal: "border-zinc-200 hover:border-zinc-300 transition-all p-6 flex flex-col group shadow-xs hover:shadow-sm",
  professional: "border-zinc-200 hover:border-zinc-300 transition-all p-6 flex flex-col group shadow-xs hover:shadow-sm",
} as const;

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang, selectedTechFilter, onSelectTechFilter }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const personalProjects = personalProjectsByLang[lang];
  const professionalProjects = professionalProjectsByLang[lang];
  const t = uiTranslations[lang].projects;

  const categoryKeys = ['all', 'ia', 'web'];
  const categoryLabels: Record<string, string> = {
    all: t.categories.all,
    ia: t.categories.ia,
    web: t.categories.web,
  };

  const matchesCategory = (proj: Project, cat: string): boolean => {
    if (cat === 'all') return true;
    if (cat === 'ia') return proj.category.includes('IA') || proj.category.includes('AI') || proj.category.includes('NLP');
    if (cat === 'web') return proj.category.includes('Web') || proj.category.includes('E-commerce');
    return true;
  };

  const matchesTech = (proj: Project, filter: string | null): boolean => {
    if (!filter) return true;
    return proj.technologies.some((tech: string) => tech.toLowerCase().includes(filter.toLowerCase()));
  };

  const renderProjectCard = (project: Project) => {
    const hasImage = Boolean(project.imageUrl);
    const isPersonal = Boolean(project.isPersonalProject);
    const sourceUrl = isPersonal ? project.url : undefined;
    const visitUrl = project.url && !isPersonal ? project.url : undefined;

    return (
      <div 
        key={project.id}
        className={`${PROJECT_CARD_VARIANTS[isPersonal ? 'personal' : 'professional']} bg-white rounded-2xl border overflow-hidden`}
      >
        {hasImage && project.imageUrl && (
          <div className="relative h-36 overflow-hidden">
            <img
              src={project.imageUrl}
              alt={`${project.title} preview`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {isPersonal && (
              <a
                href={sourceUrl!}
                target="_blank"
                rel="noreferrer"
                className="absolute top-3 right-3 z-10 p-2 bg-black/70 backdrop-blur-sm rounded-lg text-white hover:bg-black transition-colors"
                aria-label={t.viewSource}
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${
              isPersonal
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
                : 'bg-zinc-100 text-zinc-800 border-zinc-200/80'
            }`}>
              {project.category}
            </span>
            <span className="text-xs text-zinc-500 font-medium">
              {project.period}
            </span>
          </div>

          <h3 className="text-lg font-bold text-zinc-900 group-hover:text-black transition-colors mb-2 tracking-tight">
            {project.title}
          </h3>

          {project.clientOrContext && !isPersonal && (
            <p className="text-xs text-zinc-500 font-semibold mb-3 flex items-center gap-1">
              <span>{t.contextLabel}:</span>
              <span className="text-zinc-800">{project.clientOrContext}</span>
            </p>
          )}

          <ul className="space-y-2 mb-6">
            {project.description.map((desc: string, idx: number) => (
              <li key={idx} className="text-xs text-zinc-600 leading-relaxed flex items-start gap-2">
                <span className="text-zinc-400 font-bold">•</span>
                <span>{desc}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-zinc-100">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {project.technologies.map((tech: string) => (
                <button
                  key={tech}
                  onClick={() => onSelectTechFilter(tech)}
                  className="px-2 py-0.5 rounded bg-zinc-100 hover:bg-zinc-900 hover:text-white text-zinc-700 text-[11px] font-medium border border-zinc-200 transition-colors cursor-pointer"
                >
                  #{tech}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {isPersonal && sourceUrl && (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-bold hover:bg-black transition-colors shadow-xs"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{t.viewSource}</span>
                </a>
              )}
              {visitUrl && (
                <a
                  href={visitUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-900 text-xs font-bold hover:bg-zinc-200 transition-colors shadow-xs"
                >
                  <span>{t.visitProject}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="py-16 bg-white border-b border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-zinc-500 font-bold text-xs uppercase tracking-wider mb-2">
              <Rocket className="w-4 h-4 text-zinc-700" />
              {t.badge}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight">
              {t.title}
            </h2>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1 bg-zinc-100 p-1 rounded-xl border border-zinc-200">
            {categoryKeys.map((catKey) => (
              <button
                key={catKey}
                onClick={() => setActiveCategory(catKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === catKey
                    ? 'bg-white text-zinc-900 shadow-xs font-bold border border-zinc-200/80'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
                }`}
              >
                {categoryLabels[catKey]}
              </button>
            ))}
          </div>
        </div>

        {/* Personal Open-Source Projects Section */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-0.5 flex-1 bg-zinc-200" />
            <span className="px-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
              {t.personalSection}
            </span>
            <span className="h-0.5 flex-1 bg-zinc-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalProjects
              .filter(p => matchesCategory(p, activeCategory) && matchesTech(p, selectedTechFilter))
              .map(renderProjectCard)}
          </div>
        </div>

        {/* Professional & Freelance Projects Section */}
        <div className="mb-10 border-t border-zinc-200 pt-10">
          <div className="flex items-center gap-2 mb-6">
            <span className="h-0.5 flex-1 bg-zinc-200" />
            <span className="px-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
              {t.professionalSection}
            </span>
            <span className="h-0.5 flex-1 bg-zinc-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {professionalProjects
              .filter(p => matchesCategory(p, activeCategory) && matchesTech(p, selectedTechFilter))
              .map(renderProjectCard)}
          </div>
        </div>

      </div>
    </section>
  );
};

