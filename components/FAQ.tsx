'use client';

import React, { useState } from 'react';
import { FAQS } from '@/lib/data';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="wrap faq-sec" id="faq">
      <h2 className="sr-only">Shipping, Assembly &amp; Repairs FAQ</h2>
      <div className="sec-top" data-reveal>
        <span className="mono">Shipping, Assembly &amp; Repairs FAQ</span>
        <span className="mono">{FAQS.length} answers from the order desk</span>
      </div>
      <div className="faq-list" data-reveal>
        {FAQS.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={faq.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <button
                type="button"
                className="faq-q"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span className="flex flex-col items-start gap-1 pr-4">
                  <span className="mono" style={{ fontSize: '10.5px', color: 'var(--acc)' }}>
                    {faq.category}
                  </span>
                  <h3 className="font-medium text-[17px] text-[var(--ink)]">{faq.q}</h3>
                </span>
                <span className="faq-icon shrink-0" aria-hidden="true">
                  <span className="faq-icon-h"></span>
                  <span className="faq-icon-v"></span>
                </span>
              </button>
              <div className="faq-a">
                <p>{faq.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
