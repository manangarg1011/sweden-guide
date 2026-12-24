'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Languages,
  Plane,
  Wallet,
} from 'lucide-react';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type SchoolStage = 'preschool-school' | 'higher-ed' | 'friskolor';
type StudentAudience = 'swedish' | 'eu-eea' | 'non-eu';

const stageOptions: readonly TabOption<SchoolStage>[] = [
  { value: 'preschool-school', label: 'Förskola – Gymnasium' },
  { value: 'higher-ed', label: 'Universitet, Högskola & YH' },
  { value: 'friskolor', label: 'Friskolor & Queues' },
];

const csnOptions: readonly TabOption<StudentAudience>[] = [
  { value: 'swedish', label: 'Swedish Citizens' },
  { value: 'eu-eea', label: 'EU / EEA & Swiss' },
  { value: 'non-eu', label: 'Non-EU / EEA' },
];

const stageDetails: Record<
  SchoolStage,
  {
    badge: string;
    title: string;
    summary: string;
    items: { heading: string; detail: string }[];
  }
> = {
  'preschool-school': {
    badge: 'Ages 1–19',
    title: 'From play-based preschool to upper secondary tracks',
    summary:
      'Tax-funded schooling anchors childhood in Sweden, with clear transitions from subsidized preschool through compulsory grades and gymnasium.',
    items: [
      {
        heading: 'Förskola (Ages 1–5)',
        detail:
          'National curriculum focused on play, language, and outdoor life. Subsidized under maxtaxa; apply via your kommun portal early (queues can take up to 4 months).',
      },
      {
        heading: 'Förskoleklass & Grundskola (Ages 6–15)',
        detail:
          'Mandatory bridge year at age 6 followed by Grades 1–9—free including textbooks, devices, and daily hot lunches. Grades A–E (F failing) start in Grade 6.',
      },
      {
        heading: 'Gymnasium (Ages 16–19)',
        detail:
          '3-year voluntary track almost everyone takes: Högskoleförberedande (academic), Yrkesprogram (vocational with university-eligibility options), or Introductory programs.',
      },
    ],
  },
  'higher-ed': {
    badge: 'Degrees & Diplomas',
    title: 'Universitet, Högskola, and YH vocational pathways',
    summary:
      'Both universities and university colleges award accredited Bachelor’s (180 credits) and Master’s (60–120 credits) degrees, while YH focuses on rapid employability.',
    items: [
      {
        heading: 'Universitet vs. Högskola',
        detail:
          'Universitet hold broad PhD-awarding rights and research emphasis; Högskola emphasize applied, professional fields (nursing, engineering, design).',
      },
      {
        heading: 'Yrkeshögskola (YH)',
        detail:
          '1–2 year, tuition-free (for eligible residents) programs co-designed with industry, featuring LIA (Lärande i arbete) internships.',
      },
      {
        heading: 'Central Admissions',
        detail:
          'Apply via Universityadmissions.se (English) or Antagning.se (Swedish). Non-EU/EEA applicants pay a SEK 900/semester fee.',
      },
    ],
  },
  friskolor: {
    badge: 'Voucher System',
    title: 'Independent free schools (friskolor) vs. fee-paying international schools',
    summary:
      'Most “private” schools in Sweden are friskolor—100% taxpayer-funded and legally barred from charging tuition.',
    items: [
      {
        heading: 'Friskolor (e.g., IES, Kunskapsskolan)',
        detail:
          'Privately operated under the Swedish national curriculum with zero tuition fees. Popular schools use kö (queue) systems—register early.',
      },
      {
        heading: 'Fee-Paying International Schools',
        detail:
          'A smaller group (such as IB schools for temporary expat postings) sits outside the national voucher system and charges tuition.',
      },
    ],
  },
};

const universityHubs = [
  {
    city: 'Stockholm',
    institutions:
      'KTH Royal Institute of Technology, Karolinska Institutet, Stockholm University, Stockholm School of Economics (SSE)',
  },
  {
    city: 'Gothenburg',
    institutions:
      'University of Gothenburg (Sahlgrenska, Handelshögskolan), Chalmers University of Technology',
  },
  {
    city: 'Lund',
    institutions: 'Lund University (LTH, medicine, economics, student nations)',
  },
  {
    city: 'Malmö & Other Hubs',
    institutions:
      'Malmö University, Uppsala University, Linköping University, Umeå University, SLU',
  },
];

const csnDetails: Record<
  StudentAudience,
  {
    title: string;
    eligibility: string;
    permitNote: string;
  }
> = {
  swedish: {
    title: 'CSN Eligibility — Swedish Citizens',
    eligibility:
      'Generally eligible for studiemedel (bidrag grant + optional low-interest lån) when enrolled in an approved program and maintaining passing study progress.',
    permitNote: 'No residence permit restrictions apply.',
  },
  'eu-eea': {
    title: 'CSN Eligibility — EU / EEA & Swiss Citizens',
    eligibility:
      'Studying alone does not automatically qualify. Under EU rules, worker status can qualify (e.g., working at least 10 hours/week for at least 10 weeks and continuing during studies), or after qualifying residence/work ties.',
    permitNote: 'Tuition-free at Swedish universities.',
  },
  'non-eu': {
    title: 'CSN Eligibility — Non-EU / EEA Citizens',
    eligibility:
      'A study residence permit alone does not qualify for CSN. Eligibility can apply with permanent residence, refugee/protection status, or qualifying family-tie permits (generally not as a dependent of a work-permit holder).',
    permitNote:
      '2026 student permit maintenance: at least SEK 10,656/month (SEK 1,500 adult fee; 15 hrs/wk cap for bachelor/master permits granted from June 11, 2026).',
  },
};

const studentChecklist: ChecklistItem[] = [
  {
    id: 'before-apply',
    label: 'Before you apply: check entry rules & SEK 900 semester fee',
    note: 'Confirm deadlines on Universityadmissions.se and prepare transcripts/translations.',
  },
  {
    id: 'permit-funds',
    label: 'Permit & relocation: document SEK 10,656/month & health insurance',
    note: 'Short-term (<1 yr) needs comprehensive insurance; 1+ yr registers with Skatteverket.',
  },
  {
    id: 'first-weeks',
    label: 'First weeks in Sweden: Ladok, kommun portals & student ID',
    note: 'Book SFI mapping via your kommun (e.g., goteborg.se) and join a språkcafé.',
  },
  {
    id: 'credentials',
    label: 'Language & credentials: request free UHR utlåtande',
    note: 'Keep physical originals + PDF scans; regulated roles go to Socialstyrelsen or Skolverket.',
  },
];

const faqs = [
  {
    q: 'Is university education free in Sweden?',
    a: 'Tuition is free for EU/EEA and Swiss citizens as well as holders of permanent or qualifying non-study residence permits. Non-EU/EEA study-permit students pay tuition unless covered by a scholarship.',
  },
  {
    q: 'How much money do I need to show for a Swedish student residence permit?',
    a: 'For 2026 applications, Migrationsverket requires at least SEK 10,656 per month for the permit period (adult application fee: SEK 1,500; bachelor/master permits granted on or after June 11, 2026 carry a 15-hour/week work cap).',
  },
  {
    q: 'Can international students get CSN grants and loans?',
    a: 'Not on a study residence permit alone. Qualifying pathways include EU/EEA worker status, permanent residence, protection status, or eligible family-tie permits.',
  },
  {
    q: 'What is the difference between a högskola and a universitet?',
    a: 'Both use the same credit system for Bachelor’s and Master’s degrees, while universitet have broad PhD rights and stronger research focus and högskola lean more applied/professional.',
  },
  {
    q: 'Do private schools (friskolor) charge tuition fees?',
    a: 'No. Friskolor are 100% taxpayer-funded via vouchers and cannot charge tuition; only select international schools outside the Swedish system charge fees.',
  },
  {
    q: 'How do I apply to SFI, and is there a time limit?',
    a: 'Apply through your municipality’s vuxenutbildning portal. Under rules effective January 1, 2026, you generally have 3 years from admission to complete SFI (transition through Dec 31, 2028 for pre-2026 enrollees), with extensions up to 6 months at a time (max 3 extra years) for special circumstances.',
  },
  {
    q: 'Do I need a personnummer to register for SFI or study in Sweden?',
    a: 'No to apply on Universityadmissions.se. For SFI, contact your municipality’s adult education office if the portal requires a personnummer; for programs of 1+ year, register with Skatteverket after arrival.',
  },
  {
    q: 'What is a UHR assessment, and how much does it cost?',
    a: 'A UHR utlåtande is a free official recognition statement from Universitets- och högskolerådet mapping foreign qualifications to the Swedish system.',
  },
  {
    q: 'Which Swedish language level do I need for Swedish-taught university courses?',
    a: 'Typically Svenska som andraspråk 3 (SAS 3) at Komvux upper-secondary level—after SFI and grundläggande—or passing TISUS.',
  },
  {
    q: 'Can I work while studying on a student residence permit?',
    a: 'Yes, without a separate work permit, provided studies remain primary and credit-progress rules are met (15 hours/week maximum for bachelor/master permits granted from June 11, 2026).',
  },
];

const officialSources = [
  { label: 'Universityadmissions.se', url: 'https://www.universityadmissions.se/' },
  {
    label: 'Migrationsverket — Higher Education Permit',
    url: 'https://www.migrationsverket.se/en/you-want-to-apply/study/higher-education.html',
  },
  {
    label: 'Migrationsverket — Post-Study Look for Work',
    url: 'https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html',
  },
  { label: 'CSN — Student Finance Eligibility', url: 'https://www.csn.se/languages/english.html' },
  {
    label: 'Skolverket — SFI Rules (2026)',
    url: 'https://www.skolverket.se/styrning-och-ansvar/anordna-utbildning/nyanlandas-utbildning/mottagande-och-utbildning-i-komvux/skarpta-krav-i-sfi',
  },
  { label: 'UHR — Qualifications Assessment', url: 'https://www.uhr.se/en/start/' },
  { label: 'Skatteverket — Population Registration', url: 'https://www.skatteverket.se/' },
];

export function EducationClient() {
  const [stage, setStage] = useState<SchoolStage>('preschool-school');
  const [csnGroup, setCsnGroup] = useState<StudentAudience>('non-eu');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeStage = stageDetails[stage];
  const activeCsn = csnDetails[csnGroup];

  return (
    <main className="max-w-6xl mx-auto px-5 py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft size={16} /> Back to home
      </Link>

      {/* 1. School System & Friskolor */}
      <CollapsibleSection
        eyebrow="Schooling & Higher Ed"
        title="1. Swedish school system, YH diplomas & friskolor"
        summary="Switch tabs to compare preschool through gymnasium, universities/YH, and voucher-funded free schools."
        defaultOpen
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
          <p className="text-sm text-slate-600">Select an education layer:</p>
          <TabSwitcher
            ariaLabel="Education system tabs"
            variant="pill"
            options={stageOptions}
            value={stage}
            onChange={setStage}
            className="self-start"
          />
        </div>

        <div className="mt-7 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 grid place-items-center">
              <GraduationCap size={20} />
            </span>
            <span className="rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-semibold">
              {activeStage.badge}
            </span>
            <h3 className="text-xl font-bold text-slate-900">{activeStage.title}</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">{activeStage.summary}</p>
          <div className="grid md:grid-cols-3 gap-4">
            {activeStage.items.map((item) => (
              <div key={item.heading} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">{item.heading}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </CollapsibleSection>

      {/* 2. Top Universities */}
      <CollapsibleSection
        eyebrow="Central Admissions"
        title="2. Top universities across Sweden"
        summary="Key hubs from Stockholm and Gothenburg to Lund, Malmö, and Uppsala."
      >
        <div className="grid sm:grid-cols-2 gap-4">
          {universityHubs.map((hub) => (
            <div key={hub.city} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <Building2 size={16} className="text-indigo-700" /> {hub.city}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{hub.institutions}</p>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      {/* 3. Adult Education: SFI, Grundläggande & Komvux */}
      <CollapsibleSection
        eyebrow="Language & Adult Pathways"
        title="3. SFI, Grundläggande & Komvux (2026 3-year rule)"
        summary="Mapping meetings, SAS 1–3, TISUS, and immersion habits outside class."
      >
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-4 text-sm text-slate-700">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Languages size={18} className="text-blue-700" /> Registering &amp; Progression
            </div>
            <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm leading-relaxed">
              <li>
                Open your municipality’s <em>vuxenutbildning</em> / SFI portal (e.g., <code>goteborg.se</code>, <code>stockholm.se</code>, <code>malmo.se</code>).
              </li>
              <li>
                Book an introductory mapping meeting (contact adult education directly if you lack a personnummer).
              </li>
              <li>
                Place into Pathway 1, 2, or 3 (day, evening, or distance) and progress through Courses A–D.
              </li>
              <li>
                Continue to <em>Svenska som andraspråk (SAS) – Grundläggande</em>, then <em>SAS 1–3</em> (or TISUS) for Swedish-taught university entry.
              </li>
            </ol>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 leading-relaxed">
              <strong>2026 SFI time limit:</strong> 3 years from admission (pre-2026 enrollees have until December 31, 2028). Extensions are granted up to 6 months at a time (up to 3 extra years max) for special reasons.
            </div>
          </div>

          <div className="rounded-2xl bg-[#edf4fb] border border-blue-100 p-5 space-y-2.5 text-xs text-slate-700">
            <div className="flex items-center gap-2 font-bold text-blue-900 text-sm">
              <BookOpen size={16} /> Practice Outside Class
            </div>
            <p>
              <strong>Språkcafé:</strong> libraries, churches, and Röda Korset.
            </p>
            <p>
              <strong>Media:</strong> SVT Play with Swedish subtitles, <em>Radio Sweden på lätt svenska</em>, and <em>8 Sidor</em>.
            </p>
            <p>
              <strong>Habits:</strong> Anki/Babbel/Duolingo plus asking to stay in Swedish at cafés.
            </p>
          </div>
        </div>
      </CollapsibleSection>

      {/* 4. CSN & Study Residence Permits */}
      <CollapsibleSection
        eyebrow="Funding & Permits"
        title="4. CSN grants/loans & Migrationsverket study permits"
        summary="Compare CSN eligibility by status and review 2026 permit requirements."
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
          <p className="text-sm text-slate-600">Select applicant status:</p>
          <TabSwitcher
            ariaLabel="CSN eligibility group"
            variant="pill"
            options={csnOptions}
            value={csnGroup}
            onChange={setCsnGroup}
            className="self-start"
          />
        </div>

        <div className="mt-6 grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Wallet size={18} className="text-emerald-700" /> {activeCsn.title}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{activeCsn.eligibility}</p>
            <p className="text-xs text-slate-600 leading-relaxed">{activeCsn.permitNote}</p>
          </div>

          <div className="rounded-2xl bg-[#102b4c] text-white p-6 space-y-2.5 text-xs">
            <div className="flex items-center gap-2 font-bold text-[#f7ce55] text-sm">
              <Plane size={16} /> Study &amp; Post-Study Work
            </div>
            <p className="text-blue-100 leading-relaxed">
              <strong>2026 funds:</strong> SEK 10,656/month; SEK 900 application fee; SEK 1,500 adult permit fee.
            </p>
            <p className="text-blue-100 leading-relaxed">
              <strong>After graduation:</strong> after at least 2 semesters in Sweden, non-EU/EEA graduates can apply to look for work or start a business and switch via Ladok + contract.
            </p>
          </div>
        </div>
      </CollapsibleSection>

      {/* 5. Certificates & UHR + Checklist */}
      <CollapsibleSection
        eyebrow="Credentials & Checklist"
        title="5. Certificates, UHR utlåtande & newcomer checklist"
        summary="Free credential evaluation, regulated authorities, and interactive arrival checklist."
      >
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <ProgressChecklist
              heading="Newcomer Student Checklist"
              subtitle="Track key steps before applying, during relocation, and after arrival."
              items={studentChecklist}
            />
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                <Award size={17} className="text-blue-700" /> UHR Assessment (Free)
              </div>
              <p className="leading-relaxed">
                Keep physical originals and PDF scans of diplomas, transcripts, and certified translations. UHR’s <em>utlåtande</em> is free; regulated roles apply to <strong>Socialstyrelsen</strong> (healthcare) or <strong>Skolverket</strong> (teaching).
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <FileCheck2 size={16} className="text-blue-700" /> Verified Official Sources
              </h3>
              <ul className="space-y-1.5">
                {officialSources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>{src.label}</span>
                      <ExternalLink size={12} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      {/* 6. FAQs */}
      <CollapsibleSection
        eyebrow="Quick answers"
        title="6. Frequently asked questions"
        summary="10 concise answers on tuition, fees, CSN, SFI, personnummer, and UHR."
      >
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="p-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left font-semibold text-sm text-slate-900"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </CollapsibleSection>
    </main>
  );
}