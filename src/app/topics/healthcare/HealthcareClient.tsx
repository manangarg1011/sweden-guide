'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  Baby,
  ExternalLink,
  FileCheck2,
  HeartPulse,
  Hospital,
  Landmark,
  PhoneCall,
  Pill,
  ShieldCheck,
  Smile,
  Stethoscope,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import TopicHero from '@/components/TopicHero';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import { TopicPageFooter } from '@/components/TopicPageFooter';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type CareLevel = 'vårdcentral' | '1177' | 'emergency';
type EligibilityPath = 'resident' | 'eu-eea' | 'non-eu-temp';

const careLevelOptions: readonly TabOption<CareLevel>[] = [
  { value: 'vårdcentral', label: 'Vårdcentral (GP)', icon: Stethoscope },
  { value: '1177', label: '1177 Advice', icon: PhoneCall },
  { value: 'emergency', label: 'Emergency (Akuten / 112)', icon: Hospital },
];

const eligibilityOptions: readonly TabOption<EligibilityPath>[] = [
  { value: 'resident', label: 'Resident (Personnummer)' },
  { value: 'eu-eea', label: 'EU / EEA Visitor (EHIC)' },
  { value: 'non-eu-temp', label: 'Under 1 Year / Pending' },
];

const careLevelDetails: Record<
  CareLevel,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    tip: string;
  }
> = {
  vårdcentral: {
    badge: 'Primary Care · First Stop',
    title: 'Vårdcentral (Local Health Centre)',
    summary:
      'Your starting point for almost all non-emergency health issues—general checkups, infections, prescriptions, blood tests, mental health support, and referrals to specialists.',
    points: [
      'You can choose and list yourself (lista dig) at any vårdcentral in your region via 1177.se using BankID.',
      'Typical patient fee in 2026: around SEK 200–300 per visit depending on region (e.g., SEK 200 in Västra Götaland, SEK 275 in Stockholm).',
      'Always cancel early if you cannot attend—no-show fees (uteblivet besök) are often higher than the visit itself and do not count toward your frikort.',
    ],
    tip: 'If your issue requires a specialist (like dermatology or cardiology), your vårdcentral doctor will usually send a referral (remiss) first.',
  },
  '1177': {
    badge: '24/7 Nurse Triage · Free Call',
    title: '1177 Vårdguiden (Phone & Online)',
    summary:
      'Call 1177 anytime, day or night, to speak with a registered nurse (available in Swedish and English) when you are ill and unsure whether to wait, visit a vårdcentral, or go to urgent care.',
    points: [
      'Free medical advice and triage—they can direct you to the right evening/weekend clinic (jourcentral / närakut).',
      'Log in at 1177.se with BankID to read your medical journal (journalen), renew prescriptions, book appointments, and see messages from your clinic.',
      'For non-urgent questions from abroad, dial +46 771-11 77 00.',
    ],
    tip: 'Calling 1177 before heading to an emergency room saves hours of waiting—many minor injuries are treated faster at an urgent care clinic (närakut / jourcentral).',
  },
  emergency: {
    badge: 'Life-Threatening · 112 / Akutmottagning',
    title: 'Emergency Care (Akuten) & Ambulance (112)',
    summary:
      'Use 112 immediately for life-threatening emergencies: chest pain, difficulty breathing, severe bleeding, stroke symptoms, or a crime/fire in progress.',
    points: [
      'Emergency departments (akutmottagning) at hospitals prioritize strictly by medical urgency—not arrival time.',
      'Expect higher patient fees for an emergency room visit (often around SEK 400 in 2026, depending on region).',
      'For non-life-threatening urgent issues (like a mild sprain, ear infection, or fever at night), call 1177 first.',
    ],
    tip: 'Save 112 (emergency), 1177 (medical advice), and 114 14 (non-emergency police) in your phone favorites from day one.',
  },
};

const eligibilityDetails: Record<
  EligibilityPath,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  resident: {
    badge: 'Folkbokförd · Full Public Access',
    title: 'Registered Residents (with Personnummer)',
    summary:
      'Once registered in the Swedish Population Register (folkbokföring), you pay the standard subsidized patient fees and automatically qualify for Sweden’s high-cost protection caps (högkostnadsskydd).',
    points: [
      'Outpatient care is capped at SEK 1,450 per rolling 12-month period across all regions (2026).',
      'Prescription medicine is capped at SEK 3,800 per 12 months in 2026 (rising to SEK 3,850 from 1 January 2027).',
      'Hospital inpatient stays cost up to SEK 130 per day.',
    ],
    authorityLabel: '1177 — Patient Fees & High-Cost Protection',
    authorityUrl: 'https://www.1177.se/en/',
  },
  'eu-eea': {
    badge: 'EU / EEA / Switzerland',
    title: 'EU/EEA Citizens with EHIC',
    summary:
      'Bring your European Health Insurance Card (EHIC). It entitles you to necessary medical care at the same subsidized patient fees as Swedish residents while your registration is in progress or during shorter stays.',
    points: [
      'Show your physical EHIC card and passport/ID at the clinic reception.',
      'Covers necessary care that cannot wait until you return home—not planned elective travel care.',
    ],
    authorityLabel: 'Försäkringskassan — Healthcare in Sweden',
    authorityUrl: 'https://www.forsakringskassan.se/english',
  },
  'non-eu-temp': {
    badge: 'Coordination Number / Gap Period',
    title: 'Moving for Less Than 1 Year or Awaiting Personnummer',
    summary:
      'If you do not yet have a personnummer (or are staying under 12 months on a coordination number), you can still receive urgent care, but you may be billed the full unsubsidized cost unless covered by insurance or employment agreements.',
    points: [
      'Keep private travel or comprehensive health insurance active until your folkbokföring is approved.',
      'Once your personnummer is issued retroactively from your application date, ask your clinic if prior bills can be adjusted.',
    ],
    authorityLabel: '1177 — Care When Moving to Sweden',
    authorityUrl: 'https://www.1177.se/en/',
  },
};

const healthcareChecklist: ChecklistItem[] = [
  {
    id: 'save-numbers',
    label: 'Save 112 (Emergency) and 1177 (24/7 Medical Advice) in your phone',
    note: 'Available in both Swedish and English.',
  },
  {
    id: 'choose-vardcentral',
    label: 'Register at a local vårdcentral (health centre) via 1177.se',
    note: 'Requires BankID; you can switch clinics anytime if you prefer another location.',
  },
  {
    id: 'dentist-signup',
    label: 'Join Folktandvården or a private dentist for routine checkups',
    note: 'Dental care is separate from general healthcare; your annual allowance is deducted automatically.',
  },
  {
    id: 'check-lakemedelskollen',
    label: 'Bookmark Läkemedelskollen or your pharmacy app to track prescriptions',
    note: 'Automatically tracks your progress toward your medicine frikort.',
  },
  {
    id: 'insurance-gap',
    label: 'Confirm health insurance covers any gap before personnummer approval',
    note: 'Essential for non-EU arrivals awaiting final Skatteverket registration.',
  },
];

export function HealthcareClient() {
  const [careLevel, setCareLevel] = useState<CareLevel>('vårdcentral');
  const [eligibility, setEligibility] = useState<EligibilityPath>('resident');

  const activeCare = careLevelDetails[careLevel];
  const activeEligibility = eligibilityDetails[eligibility];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      <SiteHeader variant="subpage" />

      <TopicHero
        breadcrumbLabel="Healthcare"
        badgeIcon={<HeartPulse size={15} />}
        badgeText="Topic Guide · Healthcare"
        title="Healthcare in Sweden"
        description="How to navigate 1177, your local vårdcentral, emergency care, prescriptions, dental care, child clinics, and Sweden’s 2026 high-cost protection caps."
      />

      <main className="max-w-6xl mx-auto px-5 py-10 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>

        <CollapsibleSection
          eyebrow="Where to go"
          title="1. Vårdcentral, 1177 & Emergency Care"
          summary="Know which door to knock on when you get sick in Sweden."
          defaultOpen
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
            <p className="text-sm text-slate-600">Select the level of care:</p>
            <TabSwitcher
              ariaLabel="Swedish healthcare levels"
              variant="pill"
              options={careLevelOptions}
              value={careLevel}
              onChange={setCareLevel}
              className="self-start"
            />
          </div>

          <div className="mt-6 space-y-4">
            <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
              {activeCare.badge}
            </span>
            <h3 className="text-xl font-bold text-slate-900">{activeCare.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{activeCare.summary}</p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {activeCare.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-xl bg-[#edf4fb] border border-blue-100 p-4 text-sm text-slate-700">
              <strong className="text-blue-900">Our Tip:</strong> {activeCare.tip}
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Access & eligibility"
          title="2. What You Pay & High-Cost Protection (2026)"
          summary="Compare fees for residents, EU/EEA visitors, and newcomers awaiting a personnummer."
        >
          <TabSwitcher
            ariaLabel="Healthcare eligibility pathways"
            variant="pill"
            options={eligibilityOptions}
            value={eligibility}
            onChange={setEligibility}
            className="mb-6"
          />

          <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                {activeEligibility.badge}
              </span>
              <h3 className="text-xl font-bold text-slate-900">{activeEligibility.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{activeEligibility.summary}</p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {activeEligibility.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-4">
              <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                <Landmark size={18} /> Official Swedish Source
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Patient fees vary slightly by region. Note that from <strong>1 January 2027</strong>, the prescription medicine cap rises from SEK 3,800 to <strong>SEK 3,850</strong>.
              </p>
              <a
                href={activeEligibility.authorityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline"
              >
                {activeEligibility.authorityLabel} <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Pharmacies & prescriptions"
          title="3. Apotek (Pharmacies) & Medicine Costs"
          summary="Digital e-recipes (e-recept), generic swaps, and the 2026 medicine cap."
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Pill size={18} className="text-blue-700" /> Picking Up Prescriptions
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sweden uses paperless prescriptions (<em>e-recept</em>) tied to your personnummer. Walk into any pharmacy (Apoteket, Apotek Hjärtat, Kronans Apotek, Apotea) with your Swedish ID—no paper slip needed.
              </p>
              <p className="text-xs text-slate-500">
                Pharmacists may offer a cheaper generic equivalent with the same active ingredient; if you decline the swap, you pay the price difference yourself.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900">2026 Medicine Cap (Högkostnadsskydd)</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Adults:</strong> Never pay more than <strong>SEK 3,800</strong> per 12 months in 2026 (rises to SEK 3,850 on 1 Jan 2027).</li>
                <li>• <strong>Children under 18:</strong> Subsidized prescription medicines are free.</li>
                <li>• <strong>Contraceptives:</strong> Free for residents under 21 years of age.</li>
              </ul>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Teeth & family care"
          title="4. Dental Care (Tandvård), Children (BVC) & Maternity (MVC)"
          summary="Annual dental subsidies, free care for kids, and prenatal clinics."
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Smile size={18} className="text-blue-700" /> Dental Care (Folktandvården &amp; Private)
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>Free through age 19</strong> (until 31 Dec of the year you turn 19) at public clinics (regional rules vary for private).</li>
                <li>• <strong>Annual dental allowance (ATB):</strong> SEK 600/yr (ages 20–23 &amp; 67+) and SEK 300/yr (ages 24–65).</li>
                <li>• Above SEK 3,000 in reference costs, Sweden’s dental high-cost protection steps in via Försäkringskassan (with separate 10% co-pay rules for ages 67+ from 2026).</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Baby size={18} className="text-blue-700" /> Free Family &amp; Preventive Care
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                <li>• <strong>BVC (Barnavårdscentralen):</strong> Free child health checkups &amp; vaccinations from birth to school age.</li>
                <li>• <strong>MVC / Barnmorskemottagning:</strong> Free midwife care throughout pregnancy.</li>
                <li>• <strong>Outpatient care:</strong> Age limits and exemptions vary by region (check your local 1177 page).</li>
              </ul>
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          eyebrow="Action plan"
          title="5. Newcomer Healthcare Checklist & Watch-Outs"
          summary="Practical steps to set up your healthcare safety net in Sweden."
        >
          <div className="grid lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <ProgressChecklist
                heading="Healthcare setup checklist"
                subtitle="Tick off each step once you are registered in Sweden."
                items={healthcareChecklist}
              />
            </div>

            <div className="lg:col-span-2 space-y-5">
              <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <AlertTriangle size={18} /> What is NOT covered by Frikort
                </div>
                <ul className="space-y-1.5 text-xs text-amber-950 leading-relaxed">
                  <li>• Missed appointment (no-show) fees</li>
                  <li>• Most travel vaccinations &amp; medical certificates</li>
                  <li>• Private clinics without a regional agreement</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <ShieldCheck size={17} className="text-blue-700" /> Track Your Receipts
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Most regions now track your outpatient <em>högkostnadsskydd</em> electronically, but keep your visit receipts just in case you visit clinics across two different regions.
                </p>
              </div>
            </div>
          </div>
        </CollapsibleSection>
      </main>

      <TopicPageFooter />
    </div>
  );
}