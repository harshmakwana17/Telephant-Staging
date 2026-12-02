'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import { lockScroll, unlockScroll } from '@/lib/scrollLock'

// TODO(client): swap SCHEDULE_HREF for a real scheduling link if one exists.
// "Contact Our Team" (Frontend tab help step) and the footer's "Contact our
// support team." both go to hello@.
const HELP_CONTACT_HREF = 'mailto:hello@telephant.store'
const SCHEDULE_HREF = 'mailto:sales@telephant.store'
const SERVICE_AGREEMENT_HREF = '/service-agreement'

const TABS = [
  { key: 'branding', label: 'Update Branding' },
  { key: 'frontend', label: 'Frontend Development', badge: 'ON-DEMAND' },
]

const CONTENT = {
  branding: {
    steps: [
      {
        title: 'Select the Update Branding Add-on',
        desc: 'Add the Branding Pack at checkout to apply your brand identity to the selected template.',
      },
      {
        title: 'Get Your Template Copy',
        desc: "Once payment is complete, we'll deliver your selected template.",
      },
      {
        title: 'Share Your Brand Details',
        desc: 'Share your brand assets with us to personalise your selected template.',
        bullets: ['Colour Updates', 'Fonts & Typography', 'Logo Update'],
      },
      {
        title: 'Get Your Personalised Template',
        badge: 'Within 48 hrs',
        desc: 'Receive your branded template, ready to use, within 2 business days.',
      },
    ],
    note: 'Note: Weekend orders are processed the next business day. Saturday orders begin Monday, with delivery by Tuesday EOD.',
  },
  frontend: {
    steps: [
      {
        title: 'Add Development Support',
        desc: 'Select your preferred template and add Development Support at checkout to bring its design to life with frontend implementation.',
      },
      {
        title: "What You'll Get",
        desc: 'Responsive frontend, preserving its original design with',
        bullets: ['Source Code', 'Mobile Responsive', 'Pixel-Perfect Implementation'],
      },
      {
        title: 'Estimated Timeline',
        badge: 'Within 7–10 business days',
        desc: "We'll deliver your responsive frontend code within 7–10 working days.",
      },
      {
        title: 'Ready to Get Started?',
        help: true,
        desc: (
          <>
            Need further help choosing a template or understanding process?{' '}
            <a href={HELP_CONTACT_HREF} className="hiw_inline-link">
              Contact Our Team here
            </a>
          </>
        ),
      },
    ],
    note: 'Note: This service covers frontend implementation only. CMS, backend, API, and third-party integrations are excluded.',
  },
}

export function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3" />
      <path d="M8 7.2v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="8" cy="4.9" r="0.9" fill="currentColor" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 3.5l9 9M12.5 3.5l-9 9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function HowItWorksDrawer({ open = false, onClose = () => {}, initialTab = 'branding' }) {
  const [active, setActive] = useState(initialTab)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  // Jump to the requested tab each time the drawer is opened.
  useEffect(() => {
    if (open) setActive(initialTab)
  }, [open, initialTab])

  // Lock page scroll (native and Lenis) while open.
  useEffect(() => {
    if (!open) return
    lockScroll()
    return unlockScroll
  }, [open])

  // Close on Escape while open.
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const tab = CONTENT[active]

  const drawer = (
    <div
      className={`hiw_overlay${open ? ' is-open' : ''}`}
      onClick={onClose}
      aria-hidden={!open}
    >
      <aside
        className={`hiw_drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Our Process"
        data-lenis-prevent
        onClick={(event) => event.stopPropagation()}
      >
        <div className="hiw_header">
          {/* Figma 829:248: title, then the stat line 7px below; close
              button top-right. No "Add-ons" tag. */}
          <div className="hiw_top">
            <div className="hiw_titles">
              <h2 className="hiw_heading">Our Process</h2>
              <p className="hiw_intro">
                72% Client buy Branding pack | 50% Client buy Frontend Developement
              </p>
            </div>
            <button
              type="button"
              className="hiw_close"
              onClick={onClose}
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="hiw_tabs" role="tablist">
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active === item.key}
                className={`hiw_tab${active === item.key ? ' is-active' : ''}`}
                onClick={() => setActive(item.key)}
              >
                {item.label}
                {item.badge ? <span className="hiw_ondemand">{item.badge}</span> : null}
              </button>
            ))}
          </div>
        </div>

        <div className={`hiw_body is-${active}`}>
          {tab.steps.map((step, index) => (
            <div
              key={step.title}
              className={`hiw_row${step.help ? ' is-help' : ''}${step.bullets ? ' has-bullets' : ''}`}
            >
              <div className={`hiw_step${step.help ? ' is-help' : ''}`}>
                <div className={`hiw_num${step.help ? ' is-dark' : ''}`}>{index + 1}</div>
                <div className="hiw_step_body">
                  <div className="hiw_step_head">
                    <h3 className="hiw_step_title">{step.title}</h3>
                    {step.badge ? (
                    <span className="hiw_badge">
                      <span>{step.badge}</span>
                    </span>
                  ) : null}
                  </div>
                  <p className="hiw_step_desc">{step.desc}</p>
                  {step.bullets ? (
                    <div className="hiw_bullets">
                      {step.bullets.map((bullet) => (
                        <span className="hiw_bullet" key={bullet}>
                          <i />
                          {bullet}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                {step.help ? (
                  <a href={SCHEDULE_HREF} className="hiw_schedule">
                    Schedule call
                  </a>
                ) : null}
              </div>
            </div>
          ))}

          <p className="hiw_note">{tab.note}</p>
        </div>

        <div className="hiw_footer">
          <p className="hiw_footer_text">
            Add-ons are optional and can be selected at checkout. Questions?{' '}
            <a href={HELP_CONTACT_HREF} className="hiw_footer_contact">
              Contact our support team.
            </a>
          </p>
          <a
            href={SERVICE_AGREEMENT_HREF}
            className="hiw_footer_link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Service Agreement
          </a>
        </div>
      </aside>
    </div>
  )

  return mounted ? createPortal(drawer, document.body) : null
}
