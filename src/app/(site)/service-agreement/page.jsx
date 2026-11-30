import { Fragment } from 'react'

import { ServiceAgreementToc } from '@/components/legal/ServiceAgreementToc'
import { LaunchCta } from '@/components/sections/LaunchCta'
import { getSiteSettings } from '@/lib/content'

export const metadata = {
  title: 'Service Agreement',
  description:
    'Everything you get with your template, plus how our Update Branding and Development Support add-ons work, step by step.',
}

/*
 * Service Agreement page (Figma 829:652, TOC states 829:652 / 829:1083).
 *
 * Copy is kept here as data. In step and note text, **double asterisks** mark
 * the medium-weight lead-in ("Colour Updates.") exactly as in the design.
 */
const SALES_EMAIL = 'sales@telephant.store'

const GROUPS = [
  {
    id: 'update-branding',
    toc: 'Update Branding',
    heading: 'What the template includes',
    lead: 'Make the template yours with your brand identity.',
    intro: [
      'Personalise your selected template with your brand colours, typography, and logo to create a consistent visual identity.',
    ],
    addon: 'Add-on: Update Branding',
    sections: [
      {
        id: 'how-update-branding-works',
        title: 'How Update Branding Works',
        steps: [
          'Select the Update Branding add-on when purchasing your template.',
          'Complete your checkout and receive your selected template.',
          'Share your brand details, including your logo, colour palette, and typography preferences.',
          'Our team will update the template to reflect your brand identity.',
          'Receive your personalised template within 2 Business days of the working process commencing.',
        ],
        after: {
          label: 'Turnaround Time: 2 Business Days',
          text: 'Requests received over the weekend will be processed from the next working day. For example, a request received on Saturday will begin on Monday and is expected to be delivered by Tuesday EOD.',
        },
      },
      {
        id: 'what-update-branding-includes',
        title: 'What Update Branding Includes',
        steps: [
          '**Colour Updates.** Apply your brand colours across the template to create a consistent visual experience.',
          "**Fonts & Typography.** Update the typography to align with your brand's visual identity.",
          '**Brand Component Updates.** Update existing design components using your brand colours and styling.',
          '**Logo Replacement.** Replace the existing template logo with your provided brand logo.',
        ],
      },
      {
        id: 'update-branding-not-included',
        title: "What's Not Included",
        intro:
          'The Update Branding add-on covers customisation of existing branding elements only. It does not include:',
        steps: [
          '**Template Redesign.** Redesigning or restructuring the original template beyond the agreed branding updates.',
          '**New Pages & Components.** Creating additional pages, sections, layouts, or custom design components.',
          '**Content & Copywriting.** Writing, rewriting, or restructuring website content and marketing copy.',
          '**Additional Functionality & Integrations.** Developing new functionality or integrating third-party tools and services.',
          '**Photography & Image Updates.** Sourcing, creating, or replacing photographs and other visual assets to match your brand identity.',
          '**Additional Branding Revisions.** Changes to the approved branding details, including colours, typography, and logo, beyond the agreed customisation scope.',
          '**Logo Design.** Designing, redesigning, or modifying your existing brand logo.',
        ],
      },
    ],
    note: '**Note:** The branding add-on covers applying your existing brand identity to the template, not creating a new one. For example, replacing the default template logo with your supplied logo is included, whereas designing a new logo or modifying your existing logo is not. Similarly, applying your supplied brand colours and fonts is included, but creating a new colour palette or typography system is not.',
  },
  {
    id: 'development-support',
    toc: 'Development Support',
    heading: 'Development Support',
    lead: 'Take your template from design to code.',
    leadSpaced: true, // design: 40px under this lead (16px in the first group)
    intro: [
      'Want to bring your selected template to life? Choose Development Support to have our team implement the template design as a responsive, static frontend website.',
    ],
    addon: 'Add-on: Development Support | On-Demand',
    sections: [
      {
        id: 'how-development-support-works',
        title: 'How Development Support Works',
        steps: [
          'Select **Development Support** when purchasing your template.',
          'Complete your **checkout** and share your development requirements with our team.',
          'Our team reviews your selected template and prepares the frontend implementation.',
          'We build the template as responsive frontend code, following the original design.',
          'Receive your completed frontend implementation and source code.',
        ],
      },
      {
        id: 'what-development-support-includes',
        title: 'What Development Support Includes',
        steps: [
          '**Frontend Implementation.** Implementation of your selected template design into frontend code.',
          '**Responsive Development.** Layouts adapted for desktop, tablet, and mobile screens.',
          "**Pixel-Accurate Implementation.** Close attention to the original template's layout, typography, spacing, and visual details.",
          '**Frontend Source Code.** Receive the source code for your implemented website, which you can further customise.',
          '**Static Website Structure.** A frontend-only implementation without backend dependencies or CMS functionality.',
        ],
      },
      {
        id: 'estimated-timeline',
        title: 'Estimated Timeline',
        timeline: {
          label: 'Turnaround Time: 2 Business Days',
          text: 'Requests received over the weekend will be processed from the next working day. For example, a request received on Saturday will begin on Monday and is expected to be delivered by Tuesday EOD.',
        },
      },
      {
        id: 'development-support-not-included',
        title: "What's Not Included",
        intro:
          'Development Support covers frontend implementation only. The following services are outside the scope of this add-on:',
        steps: [
          'Backend development and server-side functionality.',
          'CMS setup, integration, or content management.',
          'Third-party integrations and external API connections.',
          'Functional form submissions, database connectivity, or dynamic data processing.',
          'User authentication, payment gateway integration, or booking functionality.',
          'Website hosting, domain configuration, and deployment.',
          'Ongoing maintenance, updates, or technical support after delivery.',
        ],
      },
    ],
    note: '**Important:** Development Support covers the implementation of your selected template design as static frontend code. Any additional functionality, CMS requirements, backend development, or third-party integrations will need to be scoped and quoted separately.',
  },
  {
    id: 'need-both',
    toc: 'Need Both?',
    heading: 'Need Both?',
    sections: [],
  },
]

const TOC = GROUPS.map((g) => ({
  id: g.id,
  title: g.toc,
  items: g.sections.map((s) => ({ id: s.id, title: s.title })),
}))

// "**Lead.** rest" -> <strong>Lead.</strong> rest
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>
  )
}

function Steps({ steps }) {
  return (
    <ul className="sa_steps">
      {steps.map((step) => (
        <li className="sa_step" key={step}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/service-agreement/tick.svg" alt="" width="16" height="16" className="sa_step_icon" />
          <span className="sa_step_text">
            <Rich text={step} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function Group({ group }) {
  return (
    <section className="sa_group" id={group.id} aria-labelledby={`${group.id}-heading`}>
      <h2 className="sa_heading" id={`${group.id}-heading`}>
        {group.heading}
      </h2>

      {group.lead ? (
        <div className={`sa_intro${group.leadSpaced ? ' is-spaced' : ''}`}>
          <p className="sa_lead">{group.lead}</p>
          {group.intro.map((p) => (
            <p className="sa_p" key={p}>
              {p}
            </p>
          ))}
          <p className="sa_addon">{group.addon}</p>
        </div>
      ) : null}

      {group.sections.map((section) => (
        <div className="sa_sub" id={section.id} key={section.id}>
          <h3 className="sa_subheading">{section.title}</h3>
          {section.intro ? <p className="sa_sub_intro">{section.intro}</p> : null}
          {section.timeline ? (
            <div className="sa_timeline">
              <p className="sa_lead">{section.timeline.label}</p>
              <p className="sa_p">{section.timeline.text}</p>
            </div>
          ) : null}
          {section.steps ? <Steps steps={section.steps} /> : null}
          {section.after ? (
            <div className="sa_after">
              <p className="sa_lead">{section.after.label}</p>
              <p className="sa_p">{section.after.text}</p>
            </div>
          ) : null}
        </div>
      ))}

      {group.note ? (
        <div className="sa_note">
          <Rich text={group.note} />
        </div>
      ) : null}

      {group.id === 'need-both' ? <NeedBoth /> : null}
    </section>
  )
}

function NeedBoth() {
  return (
    <>
      <div className="sa_intro">
        <p className="sa_p">
          You can select Update Branding and Development Support together at checkout.
        </p>
        <p className="sa_p">
          Get your template personalised to your brand identity and have it implemented as a
          responsive frontend website by our team.
        </p>
      </div>
      <p className="sa_lead sa_lead--flush">Have questions before purchasing?</p>
      <div className="sa_intro">
        <p className="sa_p">
          Our team is happy to help you understand the available templates, licences, and add-on
          services.
        </p>
        <p className="sa_p">
          Contact us at{' '}
          <a href={`mailto:${SALES_EMAIL}`} className="sa_email">
            {SALES_EMAIL}.
          </a>
        </p>
      </div>
    </>
  )
}

export default async function ServiceAgreementPage() {
  const settings = await getSiteSettings()

  return (
    <>
      <section className="section_sa_hero">
        <div className="sa_hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/service-agreement/hero-bg.png" alt="" className="sa_hero_bg" />
          <div className="sa_hero_content" data-animate="fade-up" data-animate-on="load">
            <div className="sa_hero_tag">Terms &amp; Conditions</div>
            <div className="sa_hero_text">
              <h1 className="sa_hero_title">Service Agreement</h1>
              <p className="sa_hero_desc">
                <span className="sa_hero_desc_strong">Everything you get with your template,</span>{' '}
                plus how our Update Branding and Frontend Development add-ons work, step by step.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section_sa">
        <div className="sa_layout">
          <aside className="sa_aside">
            <ServiceAgreementToc groups={TOC} />
          </aside>
          <div className="sa_content">
            {GROUPS.map((group) => (
              <Group group={group} key={group.id} />
            ))}
          </div>
        </div>
      </section>

      <LaunchCta settings={settings} />
    </>
  )
}
