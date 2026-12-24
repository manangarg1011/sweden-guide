'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Baby,
  ExternalLink,
  FileCheck2,
  HeartHandshake,
  Home,
  Landmark,
  Plane,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import ProgressChecklist, { type ChecklistItem } from '@/components/ProgressChecklist';
import CollapsibleSection from '@/components/CollapsibleSection';
import TabSwitcher, { type TabOption } from '@/components/TabSwitcher';

type MemberType = 'partner-sambo' | 'children' | 'elderly-parents';
type LegalTopic = 'death-inheritance' | 'divorce-custody' | 'socialtjansen' | 'travel-consent';

const memberOptions: readonly TabOption<MemberType>[] = [
  { value: 'partner-sambo', label: 'Partners & Sambo' },
  { value: 'children', label: 'Children & 18+' },
  { value: 'elderly-parents', label: 'Elderly Parents' },
];

const legalOptions: readonly TabOption<LegalTopic>[] = [
  { value: 'death-inheritance', label: 'Death & Inheritance' },
  { value: 'divorce-custody', label: 'Divorce & Custody' },
  { value: 'socialtjansen', label: 'Socialtjänsten' },
  { value: 'travel-consent', label: 'One-Parent Travel' },
];

const memberDetails: Record<
  MemberType,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    authorityLabel: string;
    authorityUrl: string;
  }
> = {
  'partner-sambo': {
    badge: 'Married & Sambo Partners',
    title: 'Equal immigration status, with the Oct 2026 & Oct 2027 rules',
    summary:
      'Under Swedish immigration law, a cohabiting partner (sambo) has the same legal status as a married spouse or registered partner. What matters is proving an established, serious relationship and meeting Sweden’s financial rules.',
    points: [
      'Since October 1, 2026, the maintenance requirement (försörjningskrav) for accompanying family members of work permit holders applies both to first applications and when extending a permit (the family member’s own eligible income can generally be counted in extensions).',
      'Transitional rule until October 1, 2027: extensions of permits granted before October 1, 2026 that are submitted no later than October 1, 2027 are assessed against the previous lower amounts. From October 2, 2027, the increased amounts apply to all applications, including extensions.',
      'Family members of ICT permit and EU Blue Card holders staying up to one year must hold comprehensive health insurance covering medical treatment and hospital care.',
      'Unmarried sambo partners do NOT automatically inherit from each other under Swedish law—write a Swedish will (testamente) witnessed by two people.',
    ],
    authorityLabel: 'Migrationsverket — Oct 2026 Rules',
    authorityUrl:
      'https://www.migrationsverket.se/en/news/2026-10-01-new-rules-for-family-members-accompanying-employees.html',
  },
  children: {
    badge: 'Minors & Young Adults (18+)',
    title: 'Individual registration, custody consent, and turning 18',
    summary:
      'Every child—including newborns—must be registered individually with Skatteverket. Sweden treats children as independent legal individuals from day one.',
    points: [
      'Under 16: a legal guardian submits the online Flytta till Sverige notification and brings the original passport and birth certificate (with certified translations if needed). Teens aged 16–17 may submit their own notification.',
      'Shared custody (gemensam vårdnad): if parents are not moving to the same address, both legal guardians must consent before Skatteverket registers the child’s Swedish address.',
      'Young adults turning 18 in Sweden can still apply to extend a permit to live with a parent if under 21, or older if they still live together and share a special relationship of dependence.',
    ],
    authorityLabel: 'Skatteverket — Flytta till Sverige',
    authorityUrl: 'https://www7.skatteverket.se/portal/flytta-till-sverige/',
  },
  'elderly-parents': {
    badge: 'Extended Relatives',
    title: 'Strict limits for permanent permits, visitor alternatives',
    summary:
      'Standard family-ties permits only cover a partner and children under 18. Bringing aging parents permanently from outside the EU is very difficult.',
    points: [
      'An elderly parent only qualifies for a permanent permit under a strict special dependence exception (e.g., severe illness or disability with no other caregiver in the home country).',
      'Most expat families invite parents on Schengen visitor visas (up to 90 days in 180 days) or a visitor’s residence permit (up to 6–9 months, with private medical insurance and proof of funds).',
      'Non-EU visitors are not covered by Swedish subsidized healthcare—without comprehensive medical travel insurance, you will be billed the full actual cost of hospital care, ambulances, and surgery.',
    ],
    authorityLabel: 'Migrationsverket — Maintenance Requirement',
    authorityUrl:
      'https://www.migrationsverket.se/en/word-explanations/maintenance-requirement-for-reference-persons.html',
  },
};

const maintenanceAmounts2026 = [
  { group: 'Single adult', amount: 'SEK 8,116 / month', legacy: 'SEK 6,243' },
  { group: 'Cohabiting spouses or sambo partners', amount: 'SEK 13,408 / month', legacy: 'SEK 10,314' },
  { group: 'Child aged 0–6', amount: 'SEK 4,337 / month', legacy: 'SEK 3,336' },
  { group: 'Child aged 7–10', amount: 'SEK 5,205 / month', legacy: 'SEK 4,004' },
  { group: 'Child aged 11–14', amount: 'SEK 6,074 / month', legacy: 'SEK 4,672' },
  { group: 'Child aged 15 or older', amount: 'SEK 6,941 / month', legacy: 'SEK 5,339' },
];

const housingNorms = [
  {
    setup: 'Single adult or couple (sambo/married)',
    minimum: '1:a or 2:a (1 room + kitchen)',
    comfortable: '2:a (1 bedroom + living room + kitchen)',
  },
  {
    setup: 'Couple + 1 child',
    minimum: '2:a (1 bedroom + living room + kitchen)',
    comfortable: '3:a (2 bedrooms + living room + kitchen)',
  },
  {
    setup: 'Couple + 2 children (under 12)',
    minimum: '2:a or 3:a (kids may share a room)',
    comfortable: '3:a or 4:a (separate bedrooms as they grow)',
  },
  {
    setup: 'Couple + 2+ older kids (12–18, different genders)',
    minimum: '3:a or 4:a',
    comfortable: '4:a+ (separate bedroom per child)',
  },
  {
    setup: 'Couple + elderly parent / adult relative',
    minimum: "3:a (non-partner adults shouldn't share a room)",
    comfortable: '3:a or 4:a (separate bedroom for each adult/couple)',
  },
];

const barnbidragRates = [
  { children: '1 child', base: 'SEK 1,250', supplement: '—', total: 'SEK 1,250 / mo' },
  { children: '2 children', base: 'SEK 2,500', supplement: 'SEK 150', total: 'SEK 2,650 / mo' },
  { children: '3 children', base: 'SEK 3,750', supplement: 'SEK 730', total: 'SEK 4,480 / mo' },
  { children: '4 children', base: 'SEK 5,000', supplement: 'SEK 1,740', total: 'SEK 6,740 / mo' },
];

const legalDetails: Record<
  LegalTopic,
  {
    badge: string;
    title: string;
    summary: string;
    points: string[];
    callout?: string;
  }
> = {
  'death-inheritance': {
    badge: 'Dödsbo & Bouppteckning',
    title: 'Estate rules, burial deadlines, and visiting parents',
    summary:
      'When a resident dies, their assets and debts form a deceased estate (dödsbo). Heirs do not inherit debts—if debts exceed assets, they are written off.',
    points: [
      '1-Month Rule: a coffin must be buried or cremated within one month of death. After cremation, you have up to one year to bury the urn.',
      'Estate inventory (bouppteckning): complete within 3 months of death and submit to Skatteverket within 1 month after that (4 months total).',
      'Death of a visitor: contact the parent’s home-country embassy or consulate in Sweden immediately to coordinate documentation, burial/cremation vs. repatriation, and death registration.',
    ],
    callout:
      'The Sambo Inheritance Trap: unmarried sambo partners do NOT automatically inherit from each other—even after 20 years together or with children. A sambo can only claim a division of the shared home and household goods (bodelning). Write a Swedish will (testamente), signed and dated in front of two witnesses.',
  },
  'divorce-custody': {
    badge: 'Tingsrätten & Underhållsstöd',
    title: 'Divorce, joint custody, and support for non-working partners',
    summary:
      'Divorce applications are filed with the District Court (tingsrätten). If you have children under 16—or if one spouse opposes the divorce—a 6-month reflection period (betänketid) applies.',
    points: [
      'A non-working dependent keeps custody: earning no income does not mean losing your children. Joint custody (gemensam vårdnad) continues unless a court rules it harms the child.',
      'Child maintenance (underhållsstöd, 2026): if the other parent does not pay, Försäkringskassan can pay SEK 1,673 (through age 7), SEK 1,823 (ages 7–14), or SEK 2,223 (age 15+) per month.',
      'Support options: registered non-working partners can register with Arbetsförmedlingen, study free SFI, and apply for temporary financial assistance (ekonomiskt bistånd) from their kommun.',
    ],
    callout:
      'Permit Caution: if your residence permit is tied to your spouse’s work permit, consult a migration lawyer before separating so you can explore switching to an independent permit.',
  },
  socialtjansen: {
    badge: 'Child Protection & LVU',
    title: 'Zero tolerance for physical punishment and how Socialtjänsten works',
    summary:
      'Sweden banned corporal punishment in 1979. Spanking, slapping, shaking, pulling ears, or locking a child in a room is illegal—even at home.',
    points: [
      'Social services (Socialtjänsten) focus primarily on voluntary support such as parenting advice, counseling, and family therapy.',
      'Under the LVU law, compulsory care can only be used if there is a significant risk of harm to the child’s health or development (abuse, violence, or severe neglect) and parents refuse voluntary help.',
      'Cultural or religious background is never legal ground for removal. Relatives and family networks are investigated first before placing a child in foster care.',
    ],
  },
  'travel-consent': {
    badge: 'International Travel',
    title: 'Traveling abroad with only one parent',
    summary:
      'When a child travels internationally without both legal guardians, border police and airlines are strict to prevent abduction.',
    points: [
      'Carry a written, signed travel consent letter from the non-traveling parent or guardian.',
      'Include the child’s full name, passport number, destination, and travel dates.',
      'Attach the non-traveling parent’s signature, phone number, and a copy of their passport photo page.',
    ],
  },
};

const familyExpiryChecklist: ChecklistItem[] = [
  {
    id: 'passports',
    label: 'Passports (set reminder 6 months before expiry)',
    note: 'Permits cannot extend beyond a passport’s expiration date.',
  },
  {
    id: 'ut-kort',
    label: 'Residence permit cards (UT-kort)',
    note: 'Track extension windows well ahead of expiry—October 2026 & October 2027 maintenance rules apply at extension.',
  },
  {
    id: 'drivers-licence',
    label: "Driver's licences",
    note: 'Non-EU/EEA licences are generally only valid for 1 year after registering in Sweden.',
  },
  {
    id: 'insurances',
    label: 'Home (hemförsäkring), car, life & travel insurance policies',
    note: 'Check age caps (60–65) on new life insurance policies for older newcomers and pensioners.',
  },
  {
    id: 'home-safe',
    label: 'Secure valuables in a certified home safe (SSF 3492 or SS-EN 1143-1)',
    note: 'Traditional bank vaults (bankfack) are increasingly rare. Bolt safes under 150 kg to the floor/wall; never leave valuables in a parked car.',
  },
];

const officialSources = [
  {
    label: 'Skatteverket — Moving to Sweden (Flytta till Sverige)',
    url: 'https://www7.skatteverket.se/portal/flytta-till-sverige/',
  },
  {
    label: 'Migrationsverket — Maintenance Requirement & 2026 Amounts',
    url: 'https://www.migrationsverket.se/en/word-explanations/maintenance-requirement-for-reference-persons.html',
  },
  {
    label: 'Migrationsverket — New Rules for Accompanying Family Members (Oct 1, 2026)',
    url: 'https://www.migrationsverket.se/en/news/2026-10-01-new-rules-for-family-members-accompanying-employees.html',
  },
  {
    label: 'Försäkringskassan — 2027 Qualification Requirements for Social Insurance',
    url: 'https://www.forsakringskassan.se/english/qualification-requirements-for-social-insurance',
  },
  {
    label: 'Försäkringskassan — Current 2026 Benefit Amounts (Barnbidrag & Underhållsstöd)',
    url: 'https://www.forsakringskassan.se/privatperson/e-tjanster-blanketter-och-informationsmaterial/aktuella-belopp',
  },
  {
    label: 'Försäkringskassan — Child Allowance & Large Family Supplement',
    url: 'https://www.forsakringskassan.se/privatperson/familj-och-barn/barnbidrag-och-flerbarnstillagg/barnbidrag-och-flerbarnstillagg-sa-funkar-det',
  },
];

export function FamilyClient() {
  const [selectedMember, setSelectedMember] = useState<MemberType>('partner-sambo');
  const [selectedLegal, setSelectedLegal] = useState<LegalTopic>('death-inheritance');

  const activeMember = memberDetails[selectedMember];
  const activeLegal = legalDetails[selectedLegal];

  return (
    <main className="max-w-6xl mx-auto px-5 py-14 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
      >
        <ArrowLeft size={16} /> Back to home
      </Link>

      {/* 1. Personnummer & Permits */}
      <CollapsibleSection
        eyebrow="Registration & Permits"
        title="1. Individual personnummer, permits & 2026–2027 rules"
        summary="Every family member registers separately; see maintenance amounts & Oct 2, 2027 transition."
        defaultOpen
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-slate-100">
          <p className="text-sm text-slate-600">Select a family member group:</p>
          <TabSwitcher
            ariaLabel="Family member permit group"
            variant="pill"
            options={memberOptions}
            value={selectedMember}
            onChange={setSelectedMember}
            className="self-start"
          />
        </div>

        <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 grid place-items-center shrink-0">
                <Users size={20} />
              </span>
              <span className="inline-block rounded-full bg-blue-50 text-blue-700 px-3 py-1 text-xs font-semibold">
                {activeMember.badge}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{activeMember.title}</h3>
            <p className="text-slate-600 leading-relaxed">{activeMember.summary}</p>
            <ul className="space-y-3 pt-2">
              {activeMember.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-slate-700">
                  <FileCheck2 size={17} className="text-blue-700 flex-shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#edf4fb] rounded-2xl p-6 border border-blue-100 space-y-4">
            <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
              <Landmark size={18} /> 2026 Maintenance Amounts
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Minimum left over each month after tax and rent. From <strong>October 2, 2027</strong>, the increased amounts apply to all applications (including extensions).
            </p>
            <div className="space-y-2 text-xs">
              {maintenanceAmounts2026.map((row) => (
                <div
                  key={row.group}
                  className="flex items-center justify-between gap-2 border-b border-blue-100 pb-1.5"
                >
                  <span className="text-slate-700">{row.group}</span>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-slate-900 block">{row.amount}</span>
                    <span className="text-[10px] text-slate-500">Prior ext.: {row.legacy}</span>
                  </div>
                </div>
              ))}
            </div>
            <a
              href={activeMember.authorityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:underline pt-1"
            >
              {activeMember.authorityLabel} <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </CollapsibleSection>

      {/* 2. Housing Size Map */}
      <CollapsibleSection
        eyebrow="Space & overcrowding norms"
        title="2. Housing size map: how big an apartment does a family need?"
        summary="1:a–4:a room counts and minimum vs. comfortable standards (trångboddhet)."
      >
        <div className="space-y-5">
          <p className="text-sm text-slate-600 leading-relaxed">
            Sweden has no single national law setting exact square meters per person, so landlords and Migrationsverket use room-count norms: <strong>1:a (1 rok)</strong> = studio, <strong>2:a (2 rok)</strong> = 1 bedroom + living room + kitchen, <strong>3:a (3 rok)</strong> = 2 bedrooms + living room + kitchen, <strong>4:a (4 rok)</strong> = 3 bedrooms + living room + kitchen.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Family Setup</th>
                  <th className="px-4 py-3">Minimum Standard (Permit / Landlord)</th>
                  <th className="px-4 py-3">Comfortable Standard (Norm 3)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {housingNorms.map((row) => (
                  <tr key={row.setup}>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.setup}</td>
                    <td className="px-4 py-3">{row.minimum}</td>
                    <td className="px-4 py-3">{row.comfortable}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link
            href="/topics/housing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
          >
            <Home size={16} /> Explore the full Housing guide <ArrowRight size={15} />
          </Link>
        </div>
      </CollapsibleSection>

      {/* 3. Newborns, Barnbidrag & Schools */}
      <CollapsibleSection
        eyebrow="Raising children"
        title="3. Having a newborn, barnbidrag (2026–2027) & enrolling in school"
        summary="SKV 7560, 3-month naming rule, Jan 1, 2027 qualification rules, and school enrollment."
      >
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-slate-900 font-bold">
              <span className="w-9 h-9 rounded-xl bg-rose-50 text-rose-700 grid place-items-center">
                <Baby size={18} />
              </span>
              Having a newborn in Sweden
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Registered (folkbokförd):</strong> your newborn’s personnummer is normally assigned directly from the maternity ward (förlossningen / BB) and mailed home.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>3-month naming rule:</strong> within two weeks of birth, Skatteverket mails a birth certificate and name-registration form—parents have 3 months to submit the name.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Not registered yet:</strong> submit form <strong>SKV 7560</strong> (<em>Komplettering till födelseanmälan</em>) to Skatteverket.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FileCheck2 size={16} className="text-blue-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Custody at birth:</strong> married parents receive joint custody automatically. Unmarried (sambo) parents must confirm parenthood before joint custody is registered.
                </span>
              </li>
            </ul>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 space-y-2 text-xs text-slate-700 leading-relaxed">
              <p className="font-bold text-blue-900 text-sm">Schools: do NOT wait for a personnummer</p>
              <p>
                Contact your local <em>kommun</em> reception unit (<em>mottagningsenhet</em>) upon arrival—children are typically placed within roughly two months. Compulsory school (<em>grundskola</em>, ages 6–16) is free with daily hot lunches. Preschool (<em>förskola</em>, ages 1–5) is heavily subsidized; apply early. Both legal guardians must sign to accept a school offer, and free mother tongue classes (<em>modersmålsundervisning</em>) are available.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-slate-900 font-bold">
              <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 grid place-items-center">
                <HeartHandshake size={18} />
              </span>
              Barnbidrag &amp; flerbarnstillägg (2026)
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="px-3.5 py-2.5">Children</th>
                    <th className="px-3.5 py-2.5">Barnbidrag</th>
                    <th className="px-3.5 py-2.5">Supplement</th>
                    <th className="px-3.5 py-2.5">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {barnbidragRates.map((r) => (
                    <tr key={r.children}>
                      <td className="px-3.5 py-2.5 font-medium text-slate-900">{r.children}</td>
                      <td className="px-3.5 py-2.5">{r.base}</td>
                      <td className="px-3.5 py-2.5">{r.supplement}</td>
                      <td className="px-3.5 py-2.5 font-bold text-slate-900">{r.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tax-free and split <strong>50/50 by default</strong> (SEK 625 each per child) for children born on or after March 1, 2014. Newcomers must notify Försäkringskassan to confirm insurance affiliation. Continues through the quarter your child turns 16, when CSN pays <em>studiebidrag</em> during <em>gymnasium</em> (excluding July–August).
            </p>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2 text-xs text-amber-950 leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-amber-900 text-sm">
                <AlertTriangle size={17} /> January 1, 2027 Qualification Rules (Kvalificering)
              </div>
              <p>
                People who move to Sweden on or after <strong>January 1, 2027</strong> must qualify before receiving residence-based benefits such as <strong>barnbidrag</strong> (including <em>flerbarnstillägg</em>), <strong>basic/minimum-level parental benefit</strong> (<em>föräldrapenning på grund- och lägstanivå</em>), and <strong>housing allowance</strong> (<em>bostadsbidrag</em>). Residents registered before January 1, 2027 are not affected.
              </p>
              <ul className="list-disc pl-4 space-y-1">
                <li>
                  <strong>Residency path:</strong> 5 years total in Sweden (or another EU/EEA country) during the past 15 years.
                </li>
                <li>
                  <strong>Income path (2027):</strong> at least <strong>SEK 41,568/month</strong> for 6 consecutive months, OR <strong>SEK 21,650/month</strong> for 12 of the past 24 months (income from employment/self-employment earned after moving to Sweden).
                </li>
                <li>
                  <strong>Parent rule:</strong> for <em>barnbidrag</em>, only one parent needs to qualify (that parent receives the full allowance). For <em>bostadsbidrag</em>, both married/sambo parents must qualify.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      {/* 4. Legal Protection & Life Events */}
      <CollapsibleSection
        eyebrow="Emergencies & legal rights"
        title="4. Death, divorce, Socialtjänsten & one-parent travel"
        summary="Switch tabs to review Swedish legal rules when life throws a curveball."
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-100">
          <p className="text-sm text-slate-600">Select a legal topic:</p>
          <TabSwitcher
            ariaLabel="Family legal topics"
            variant="pill"
            options={legalOptions}
            value={selectedLegal}
            onChange={setSelectedLegal}
            className="self-start"
          />
        </div>

        <div className="mt-7 grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 grid place-items-center shrink-0">
                {selectedLegal === 'travel-consent' ? <Plane size={20} /> : <Scale size={20} />}
              </span>
              <span className="inline-block rounded-full bg-slate-100 text-slate-700 px-3 py-1 text-xs font-semibold">
                {activeLegal.badge}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{activeLegal.title}</h3>
            <p className="text-slate-600 leading-relaxed">{activeLegal.summary}</p>
            <ul className="space-y-3 pt-2">
              {activeLegal.points.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-slate-700">
                  <FileCheck2 size={17} className="text-blue-700 flex-shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {activeLegal.callout && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <AlertTriangle size={18} /> Important Watch-Out
              </div>
              <p className="text-xs text-amber-950 leading-relaxed">{activeLegal.callout}</p>
            </div>
          )}
        </div>
      </CollapsibleSection>

      {/* 5. Insurance, Safes & Document Tracker */}
      <CollapsibleSection
        eyebrow="Protection & tracking"
        title="5. Insurance, home safes (bankfack) & 6-month expiry tracker"
        summary="Interactive checklist for passports, UT-kort, licences, insurance, and valuables."
      >
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3">
            <ProgressChecklist
              heading="6-month family document & safety tracker"
              subtitle="Set annual calendar reminders 6 months before each expiry date."
              items={familyExpiryChecklist}
            />
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-[#102b4c] text-white rounded-3xl p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f7ce55]">
                <ShieldCheck size={15} /> Insurance basics
              </div>
              <p className="text-xs text-blue-100 leading-relaxed">
                <strong>Hemförsäkring</strong> covers fire, water damage, burglary/theft, liability, legal protection, and typically 45 days of travel insurance. Consider term life insurance alongside your employer or union <em>tjänstegrupplivförsäkring</em>.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3">
              <h3 className="font-bold text-slate-900 text-sm">Official Sources</h3>
              <ul className="space-y-2">
                {officialSources.map((src) => (
                  <li key={src.url}>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>{src.label}</span>
                      <ExternalLink size={12} className="shrink-0 mt-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CollapsibleSection>
    </main>
  );
}