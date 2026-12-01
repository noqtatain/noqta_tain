import React from 'react';

// License agreement for the NOQTA.CHAT application published in the Bitrix24 Market
// (app code rawaj_tech.noqta_chat). Rewritten 2026-12-01 at the Bitrix24 moderator's request:
// the EULA must govern the Bitrix24 application itself, not the wider NOQTA.CHAT service.

const sections = [
  {
    title: '1. Terms and definitions',
    items: [
      '“Licensor” means Noqtatain (نقطتين), the developer and publisher of the Application.',
      '“Licensee” means the legal entity or individual that installs the Application on a Bitrix24 account, and the employees of that Bitrix24 account who use it.',
      '“Application” means the NOQTA.CHAT application for Bitrix24 (application code rawaj_tech.noqta_chat), published in the Bitrix24 Market, including its updates.',
      '“Bitrix24” means the Bitrix24 cloud service in which the Application is installed and run, and the company that operates it.',
      '“Service” means the NOQTA.CHAT web service at https://app.noqtachat.com to which the Application connects in order to send and receive WhatsApp messages.',
      '“Bitrix24 Market” means the Bitrix24 application catalog through which the Application is distributed.',
    ],
  },
  {
    title: '2. Subject of the agreement',
    paragraphs: [
      'The Licensor grants the Licensee a non-exclusive, non-transferable, revocable right to use the Application within the Licensee’s own Bitrix24 account, for the Licensee’s internal business purposes, for as long as the Application stays installed and this agreement is in force.',
      'The Application connects WhatsApp to Bitrix24: it delivers WhatsApp conversations into Bitrix24 Open Channels, links them to CRM records, adds WhatsApp actions to CRM automation rules, adds WhatsApp campaigns, and shows a WhatsApp widget in CRM records and chats.',
      'The right to use the Application is granted only in the form in which the Application is published in the Bitrix24 Market. No source code is provided.',
    ],
  },
  {
    title: '3. Acceptance',
    paragraphs: [
      'By installing the Application from the Bitrix24 Market, the Licensee confirms that it has read this agreement and accepts it in full. If the Licensee does not accept this agreement, it must not install the Application, or must uninstall it.',
      'The person who installs the Application confirms that they are a Bitrix24 administrator of the account and are authorized to accept this agreement on behalf of the Licensee.',
    ],
  },
  {
    title: '4. Fees and trial period',
    paragraphs: [
      'Installing the Application from the Bitrix24 Market is free of charge.',
      'Sending and receiving WhatsApp messages through the Application requires a paid subscription to the Service. Subscription prices, per-template message charges and the free trial period are listed in the Application’s description in the Bitrix24 Market. Fees for the Service are paid to the Licensor, not to Bitrix24.',
      'WhatsApp Business API numbers additionally require an account with SendPulse, which bills the Licensee directly under its own terms.',
      'The Licensor may change prices with at least 30 days’ notice. Changes do not apply to a period that has already been paid for.',
    ],
  },
  {
    title: '5. Rights and obligations of the Licensee',
    paragraphs: ['The Licensee may install the Application, configure it, grant access to it to its own Bitrix24 employees, and uninstall it at any time. The Licensee must not:'],
    items: [
      'copy, modify, decompile, disassemble or otherwise try to obtain the source code of the Application;',
      'sell, rent, sublicense or otherwise make the Application available to third parties outside its own Bitrix24 account;',
      'use the Application to send spam, unsolicited bulk messages, or content that breaks applicable law or the WhatsApp Business and WhatsApp Messaging policies;',
      'use the Application in a way that disrupts the Application, the Service, Bitrix24 or WhatsApp.',
    ],
    after: [
      'The Licensee is responsible for having a lawful basis and any consents required to message its customers on WhatsApp and to process their data in Bitrix24.',
    ],
  },
  {
    title: '6. Rights and obligations of the Licensor',
    paragraphs: [
      'The Licensor keeps the Application working with the current version of Bitrix24, fixes errors it becomes aware of, and may release updates. Updates are delivered through the Bitrix24 Market.',
      'The Licensor provides support by email (info@noqtatain.com), phone and WhatsApp (+966 54 356 9492), Sunday to Thursday, 9:00 to 18:00 Riyadh time (GMT+3).',
      'The Licensor may suspend access to the Service for a Licensee that breaks this agreement, or for unpaid subscriptions after the trial period ends.',
    ],
  },
  {
    title: '7. Intellectual property',
    paragraphs: [
      'All rights to the Application, including its code, design, name and logo, belong to the Licensor. This agreement does not transfer any of those rights to the Licensee beyond the right of use described in section 2.',
      'Data that the Licensee sends or receives through the Application remains the property of the Licensee.',
    ],
  },
  {
    title: '8. Personal data',
    paragraphs: [
      'When the Application processes personal data of the Licensee’s customers and employees (for example WhatsApp phone numbers, names and message contents), it does so on behalf of the Licensee and only to provide the Application’s functions. The Licensee is the controller of that data.',
      'What data the Application accesses, why, where it is stored and how long it is kept is described in the NOQTA.CHAT Privacy Policy at https://noqtatain.com/noqtachat/privacy.',
    ],
  },
  {
    title: '9. Third-party services',
    paragraphs: [
      'The Application depends on services the Licensor does not control: Bitrix24, WhatsApp (Meta), and, for WhatsApp Business API numbers, SendPulse. Their availability, policies and pricing are set by those companies.',
      'WhatsApp may limit or block a phone number, in particular a number connected by QR code, if it considers the number’s messaging to break its policies. The Licensor is not responsible for such restrictions.',
    ],
  },
  {
    title: '10. Bitrix24 is not a party to this agreement',
    paragraphs: [
      'This agreement is concluded between the Licensor and the Licensee only. Bitrix24 is not a party to it and is not responsible for the Application, its operation, its support, or any claims related to it. All claims concerning the Application must be addressed to the Licensor.',
    ],
  },
  {
    title: '11. Warranty and limitation of liability',
    paragraphs: [
      'The Application is provided “as is”. The Licensor does not guarantee that it will be free of errors or work without interruption, or that it will meet every requirement of the Licensee.',
      'To the maximum extent permitted by law, the Licensor is not liable for indirect damages, lost profits, lost data or business interruption arising from the use of, or inability to use, the Application. The Licensor’s total liability under this agreement is limited to the fees the Licensee paid for the Service in the three months before the claim.',
    ],
  },
  {
    title: '12. Term and termination',
    paragraphs: [
      'This agreement starts when the Application is installed and lasts until it is uninstalled from the Licensee’s Bitrix24 account.',
      'The Licensee may end this agreement at any time by uninstalling the Application. The Licensor may end it if the Licensee breaks it, by notifying the Licensee by email.',
      'After the Application is uninstalled, it no longer has access to the Licensee’s Bitrix24 account. Data held by the Service is handled as described in the Privacy Policy.',
    ],
  },
  {
    title: '13. Changes to this agreement',
    paragraphs: [
      'The Licensor may update this agreement. The current version is always published at this address with its date. Continued use of the Application after an update means the Licensee accepts the updated agreement.',
    ],
  },
  {
    title: '14. Governing law and disputes',
    paragraphs: [
      'This agreement is governed by the laws of the Kingdom of Saudi Arabia. The parties will first try to resolve any dispute by negotiation; if that fails, the dispute will be referred to the competent courts of the Kingdom of Saudi Arabia.',
    ],
  },
];

export default function NoqtaChatEula() {
  return (
    <div dir="ltr" className="bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.16),transparent_32rem)]" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-400">
            NOQTA.CHAT for Bitrix24
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            End-User License Agreement
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">
            License agreement for the NOQTA.CHAT application for Bitrix24, published in the Bitrix24 Market.
          </p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">Last updated: December 1, 2026</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
          {sections.map((s, i) => (
            <section key={s.title} className={i === 0 ? '' : 'mt-10'}>
              <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{s.title}</h2>
              {(s.paragraphs || []).map((p) => (
                <p key={p} className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{p}</p>
              ))}
              {s.items && (
                <ul className="mt-4 space-y-3 pl-6 text-slate-700 dark:text-slate-300">
                  {s.items.map((item) => (
                    <li key={item} className="list-disc leading-8">{item}</li>
                  ))}
                </ul>
              )}
              {(s.after || []).map((p) => (
                <p key={p} className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{p}</p>
              ))}
            </section>
          ))}

          <section className="mt-10 rounded-2xl bg-slate-100 p-6 dark:bg-slate-800">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">15. Licensor contact details</h2>
            <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">
              Noqtatain (نقطتين), Kingdom of Saudi Arabia
              <br />
              Email:{' '}
              <a href="mailto:info@noqtatain.com" className="font-semibold text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300">
                info@noqtatain.com
              </a>
              <br />
              Phone and WhatsApp: +966 54 356 9492
              <br />
              Website: https://noqtatain.com
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
