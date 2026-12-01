import React, { useState } from 'react';

// Privacy policy for the NOQTA.CHAT service and its Bitrix24 application (rawaj_tech.noqta_chat).
// Added 2026-12-01: the Bitrix24 moderator asked for an English privacy policy; the company-wide
// /privacy-policy page is Arabic-only and does not describe what the app processes.

const content = {
  en: {
    dir: 'ltr',
    switchLabel: 'العربية',
    eyebrow: 'NOQTA.CHAT',
    title: 'Privacy Policy',
    intro:
      'This policy explains what data the NOQTA.CHAT service (https://app.noqtachat.com) and the NOQTA.CHAT application for Bitrix24 process, why, where it is stored, and how long it is kept. NOQTA.CHAT is operated by Noqtatain (نقطتين), Kingdom of Saudi Arabia.',
    updated: 'Last updated: December 1, 2026',
    sections: [
      {
        title: '1. Our role',
        paragraphs: [
          'For data about your customers and your Bitrix24 employees, you (the company that uses NOQTA.CHAT) are the controller and Noqtatain processes the data on your behalf, only to provide the service. For the data of your own NOQTA.CHAT account, Noqtatain is the controller.',
        ],
      },
      {
        title: '2. Data we process',
        items: [
          'NOQTA.CHAT account: your name, email address, phone number, organization name, sign-in credentials (passwords are stored only as hashes by our authentication provider), subscription and balance records.',
          'Bitrix24 connection: your portal address and the access tokens Bitrix24 issues to the application; Open Channel settings.',
          'Bitrix24 employees: user ID, name and active status, used to let your administrator choose who may use the application. Portals connected before December 2026 may also have stored the employee’s email address.',
          'Bitrix24 CRM: IDs, names and phone numbers of contacts, leads, deals and companies, and the pipeline stages and field values you choose when matching chats or building campaign audiences.',
          'WhatsApp conversations: customers’ phone numbers and WhatsApp profile names, message text, media files (images, video, voice notes, documents, stickers), delivery statuses, and WhatsApp group names and participants.',
          'WhatsApp connection data: for numbers connected by QR code, the WhatsApp Web session keys; for WhatsApp Business API numbers, the SendPulse account credentials you enter.',
          'Technical logs: request times, IP addresses and error messages, used to keep the service running and to investigate problems.',
        ],
      },
      {
        title: '3. Why we process it',
        paragraphs: ['We use the data only to provide NOQTA.CHAT:'],
        items: [
          'to deliver customer WhatsApp messages into your Bitrix24 Open Channels and your operators’ replies back to WhatsApp;',
          'to link conversations to the right CRM records;',
          'to run the automation rules and campaigns you set up;',
          'to control which of your employees can use the application;',
          'to bill your subscription and template messages, and to give you support.',
        ],
        after: [
          'We do not sell your data, do not use it for advertising, and do not read your conversations except when you ask us to investigate a problem.',
        ],
      },
      {
        title: '4. Where it is stored and who else processes it',
        paragraphs: ['Your data is stored on a dedicated server rented from Hostinger. These companies process data for us or for you as part of the service:'],
        items: [
          'Hostinger: server hosting.',
          'Supabase: NOQTA.CHAT accounts, authentication and billing records.',
          'Cloudflare: secure network connection (HTTPS) between you and our server.',
          'WhatsApp (Meta): delivery of WhatsApp messages.',
          'SendPulse: delivery of messages for WhatsApp Business API numbers, under your own SendPulse account.',
          'Bitrix24: your Bitrix24 account, where conversations and CRM data are shown.',
        ],
      },
      {
        title: '5. How long we keep it',
        paragraphs: [
          'We keep your data while your NOQTA.CHAT account is active. When you uninstall the application from Bitrix24, it immediately loses access to your Bitrix24 account. Message history and the rest of your data stay in your NOQTA.CHAT account until you delete the account or ask us to delete the data; we then delete it within 30 days, except billing records that the law requires us to keep.',
        ],
      },
      {
        title: '6. Security',
        paragraphs: [
          'All traffic is encrypted with HTTPS. Bitrix24 tokens and WhatsApp credentials are kept only on our server and are never shown in the browser. Each organization can see only its own data, and access by our staff is limited to the people who run and support the service.',
        ],
      },
      {
        title: '7. Your rights',
        paragraphs: [
          'You can ask to see, correct, export or delete your data by writing to info@noqtatain.com. If you are a customer of a company that uses NOQTA.CHAT, please contact that company first, because it decides how your data is used; we will help it answer your request. We handle personal data in line with the Saudi Personal Data Protection Law (PDPL).',
        ],
      },
      {
        title: '8. Changes to this policy',
        paragraphs: [
          'We may update this policy. The current version is always published at this address with its date.',
        ],
      },
    ],
    contactTitle: '9. Contact',
    contact: 'Noqtatain (نقطتين), Kingdom of Saudi Arabia. Email: info@noqtatain.com. Phone and WhatsApp: +966 54 356 9492.',
  },
  ar: {
    dir: 'rtl',
    switchLabel: 'English',
    eyebrow: 'نقطة شات NOQTA.CHAT',
    title: 'سياسة الخصوصية',
    intro:
      'توضح هذه السياسة البيانات التي تعالجها خدمة NOQTA.CHAT (https://app.noqtachat.com) وتطبيق NOQTA.CHAT لـ Bitrix24، ولماذا، وأين تُحفظ، وكم من الوقت. تُشغّل NOQTA.CHAT شركة نقطتين (Noqtatain) في المملكة العربية السعودية.',
    updated: 'آخر تحديث: 1 ديسمبر 2026',
    sections: [
      {
        title: '1. دورنا',
        paragraphs: [
          'بالنسبة لبيانات عملائك وموظفيك في Bitrix24، فأنت (الشركة التي تستخدم NOQTA.CHAT) المتحكم في البيانات، وتعالجها نقطتين نيابة عنك ولغرض تقديم الخدمة فقط. أما بيانات حسابك في NOQTA.CHAT فنقطتين هي المتحكم فيها.',
        ],
      },
      {
        title: '2. البيانات التي نعالجها',
        items: [
          'حساب NOQTA.CHAT: الاسم والبريد الإلكتروني ورقم الهاتف واسم المنشأة وبيانات الدخول (كلمات المرور تُحفظ مشفّرة فقط لدى مزوّد المصادقة)، وسجلات الاشتراك والرصيد.',
          'ربط Bitrix24: عنوان البوابة ورموز الوصول التي يصدرها Bitrix24 للتطبيق، وإعدادات القنوات المفتوحة.',
          'موظفو Bitrix24: رقم المستخدم والاسم وحالة التفعيل، ليختار مسؤول البوابة من يستخدم التطبيق. البوابات المربوطة قبل ديسمبر 2026 قد تكون حفظت البريد الإلكتروني للموظف أيضًا.',
          'بيانات CRM في Bitrix24: أرقام وأسماء وأرقام هواتف جهات الاتصال والعملاء المحتملين والصفقات والشركات، ومراحل المسار وقيم الحقول التي تختارها عند ربط المحادثات أو تحديد جمهور الحملات.',
          'محادثات واتساب: أرقام هواتف العملاء وأسماؤهم في واتساب، ونص الرسائل، والوسائط (الصور والفيديو والرسائل الصوتية والمستندات والملصقات)، وحالات التسليم، وأسماء مجموعات واتساب وأعضاؤها.',
          'بيانات ربط واتساب: مفاتيح جلسة واتساب ويب للأرقام المربوطة برمز QR، وبيانات حساب SendPulse التي تدخلها لأرقام WhatsApp Business API.',
          'السجلات التقنية: أوقات الطلبات وعناوين IP ورسائل الأخطاء، لتشغيل الخدمة وتحليل المشكلات.',
        ],
      },
      {
        title: '3. لماذا نعالجها',
        paragraphs: ['نستخدم البيانات لتقديم NOQTA.CHAT فقط:'],
        items: [
          'لإيصال رسائل العملاء على واتساب إلى القنوات المفتوحة في Bitrix24، وإيصال ردود موظفيك إلى واتساب؛',
          'لربط المحادثات بسجلات CRM الصحيحة؛',
          'لتشغيل قواعد الأتمتة والحملات التي تنشئها؛',
          'للتحكم في من يستخدم التطبيق من موظفيك؛',
          'لاحتساب الاشتراك ورسائل القوالب، ولتقديم الدعم.',
        ],
        after: [
          'لا نبيع بياناتك، ولا نستخدمها للإعلانات، ولا نطّلع على محادثاتك إلا إذا طلبت منا فحص مشكلة.',
        ],
      },
      {
        title: '4. أين تُحفظ ومن يعالجها أيضًا',
        paragraphs: ['تُحفظ بياناتك على خادم مخصص مستأجر من Hostinger. وتعالج الشركات التالية البيانات لصالحنا أو لصالحك ضمن الخدمة:'],
        items: [
          'Hostinger: استضافة الخادم.',
          'Supabase: حسابات NOQTA.CHAT والمصادقة وسجلات الفوترة.',
          'Cloudflare: الاتصال الآمن (HTTPS) بينك وبين خادمنا.',
          'واتساب (Meta): إيصال رسائل واتساب.',
          'SendPulse: إيصال رسائل أرقام WhatsApp Business API عبر حسابك في SendPulse.',
          'Bitrix24: حسابك في Bitrix24 الذي تظهر فيه المحادثات وبيانات CRM.',
        ],
      },
      {
        title: '5. مدة الاحتفاظ',
        paragraphs: [
          'نحتفظ ببياناتك ما دام حسابك في NOQTA.CHAT فعّالًا. عند حذف التطبيق من Bitrix24 يفقد التطبيق الوصول إلى حسابك في Bitrix24 فورًا. يبقى سجل الرسائل وبقية بياناتك في حساب NOQTA.CHAT حتى تحذف الحساب أو تطلب منا حذف البيانات، فنحذفها خلال 30 يومًا، باستثناء سجلات الفوترة التي يلزمنا النظام بالاحتفاظ بها.',
        ],
      },
      {
        title: '6. الأمان',
        paragraphs: [
          'كل الاتصالات مشفّرة عبر HTTPS. رموز Bitrix24 وبيانات ربط واتساب تُحفظ على خادمنا فقط ولا تظهر في المتصفح. ترى كل منشأة بياناتها فقط، ويقتصر وصول فريقنا على من يشغّل الخدمة ويقدّم الدعم.',
        ],
      },
      {
        title: '7. حقوقك',
        paragraphs: [
          'يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو تصديرها أو حذفها بمراسلتنا على info@noqtatain.com. إذا كنت عميلًا لشركة تستخدم NOQTA.CHAT فتواصل معها أولًا لأنها هي من يحدد استخدام بياناتك، وسنساعدها في تلبية طلبك. نعالج البيانات الشخصية وفق نظام حماية البيانات الشخصية في المملكة العربية السعودية.',
        ],
      },
      {
        title: '8. تحديث هذه السياسة',
        paragraphs: ['قد نحدّث هذه السياسة، وتُنشر النسخة الحالية دائمًا على هذا العنوان مع تاريخها.'],
      },
    ],
    contactTitle: '9. التواصل',
    contact: 'شركة نقطتين، المملكة العربية السعودية. البريد الإلكتروني: info@noqtatain.com. الهاتف وواتساب: ‎+966 54 356 9492.',
  },
};

export default function NoqtaChatPrivacy() {
  const [lang, setLang] = useState(() =>
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('lang') === 'ar' ? 'ar' : 'en',
  );
  const t = content[lang];

  return (
    <div dir={t.dir} lang={lang} className="bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.16),transparent_32rem)]" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-start justify-between gap-4">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-400">
              {t.eyebrow}
            </p>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="rounded-full border border-violet-300 px-4 py-1.5 text-sm font-semibold text-violet-700 hover:bg-violet-50 dark:border-violet-700 dark:text-violet-300 dark:hover:bg-violet-900/30"
            >
              {t.switchLabel}
            </button>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-5xl">{t.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300">{t.intro}</p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{t.updated}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-10">
          {t.sections.map((s, i) => (
            <section key={s.title} className={i === 0 ? '' : 'mt-10'}>
              <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{s.title}</h2>
              {(s.paragraphs || []).map((p) => (
                <p key={p} className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{p}</p>
              ))}
              {s.items && (
                <ul className="mt-4 space-y-3 ps-6 text-slate-700 dark:text-slate-300">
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
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{t.contactTitle}</h2>
            <p className="mt-4 leading-8 text-slate-700 dark:text-slate-300">{t.contact}</p>
          </section>
        </div>
      </article>
    </div>
  );
}
