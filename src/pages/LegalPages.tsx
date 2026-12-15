import React from 'react';
import { usePageMetadata } from '../components/SeoTitle';

export const PrivacyPolicyPage: React.FC = () => {
  usePageMetadata({
    title: 'Privacy Policy',
    description: 'Privacy Policy for Globentra — Global Trade Network B2B facilitation platform.',
  });

  return (
    <div className="bg-slate-50 min-h-screen py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#0A1628]">Privacy Policy</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          GLOBENTRA — Global Trade Network collects business contact details, company profiles, and requirement
          specifications solely to evaluate commercial enquiries, facilitate buyer-seller matching, coordinate projects,
          and administer Trade Partner Membership requests.
        </p>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <h2 className="font-display text-lg font-bold text-[#0A1628]">1. Data Protection &amp; Access Control</h2>
          <p>
            Submitted business requirements, membership enquiries, and contact messages are stored securely and restricted
            strictly to authorized Globentra administrators for verification and commercial coordination.
          </p>
          <h2 className="font-display text-lg font-bold text-[#0A1628]">2. Commercial Introductions</h2>
          <p>
            Relevant specification details are shared with prospective counterparties only as part of Globentra’s
            structured facilitation workflow.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  usePageMetadata({
    title: 'Terms & Conditions',
    description: 'Terms and Conditions governing Globentra B2B facilitation and Trade Partner Membership.',
  });

  return (
    <div className="bg-slate-50 min-h-screen py-14">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 space-y-6">
        <h1 className="font-display text-3xl font-bold text-[#0A1628]">Terms &amp; Conditions</h1>
        <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            GLOBENTRA operates as a multi-sector B2B business facilitator connecting buyers, sellers, manufacturers,
            suppliers, service providers, and project stakeholders.
          </p>
          <h2 className="font-display text-lg font-bold text-[#0A1628]">1. Trade Partner Membership</h2>
          <p>
            The Trade Partner Membership fee is ₹15,000 for a validity period of 3 Years. Submitting an online
            membership enquiry registers interest only; membership activation and Trade Partner ID issuance occur strictly
            after verification and payment through the officially configured Globentra payment channel.
          </p>
          <h2 className="font-display text-lg font-bold text-[#0A1628]">2. Commercial Due Diligence</h2>
          <p>
            Counterparties remain responsible for executing their own commercial contracts, inspections, regulatory
            compliance, and financial settlements.
          </p>
        </div>
      </div>
    </div>
  );
};
