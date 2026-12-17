<template>
  <LegalDocument line1="Privacy" line2="policy." :updated="updated" :sections="sections">
    <section id="who-we-are">
      <h2>Who we are</h2>
      <p>
        This policy explains how Oretto LLP (“Oretto”, “we”, “us”) handles personal data collected through
        oretto.com. We are responsible for that data under India’s Digital Personal Data Protection Act, 2023.
      </p>
    </section>

    <section id="what-we-collect">
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Details you send us.</strong> When you book a consultation or send an enquiry, we receive your
          name, email address and phone number, what your enquiry is about, and anything you write in your
          message. The contact form also asks for a title and your preferred language.
        </li>
        <li>
          <strong>Technical data.</strong> Like any website, our server receives your IP address, your browser
          type and the pages you request, and records them in its logs.
        </li>
      </ul>
      <p>This website does not take payments, and there are no accounts to sign up for.</p>
    </section>

    <section id="how-we-use-it">
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and arrange the consultation you ask for.</li>
        <li>To discuss and deliver the design work or pieces you ask us about.</li>
        <li>To keep the website secure and working.</li>
      </ul>
      <p>
        We do not sell your personal data or use it for advertising. We will only send you marketing messages
        if you ask us to.
      </p>
    </section>

    <section id="who-we-share-it-with">
      <h2>Who we share it with</h2>
      <p>We share personal data only with the service providers that run this website for us, and only what they need:</p>
      <ul>
        <li><strong>Brevo</strong>, which delivers enquiry and consultation emails to our team.</li>
        <li><strong>Our hosting provider</strong>, which runs the server this website lives on, including its logs.</li>
        <li>
          <strong>Google Fonts.</strong> Your browser loads this website’s typefaces from Google, which receives
          your IP address when it does.
        </li>
      </ul>
      <p>
        Some of these providers process data outside India. If you message or call us on WhatsApp, WhatsApp’s own
        privacy policy also applies. We may also disclose personal data where the law requires it.
      </p>
    </section>

    <section id="cookies">
      <h2>Cookies</h2>
      <p>
        oretto.com does not use advertising or analytics cookies, and nothing on it tracks you across other
        websites. It keeps one note in your browser’s session storage: that you have already seen the opening
        animation, so it does not play on every page. The note is deleted when you close the tab.
      </p>
    </section>

    <section id="how-long-we-keep-it">
      <h2>How long we keep it</h2>
      <p>
        We keep enquiry details for as long as we need them to respond to you and to carry out any work you ask us
        to do, and then delete them, unless the law requires us to keep them longer. Server logs are kept for a
        short period and then deleted.
      </p>
    </section>

    <section id="your-rights">
      <h2>Your rights</h2>
      <p>Under the Digital Personal Data Protection Act, 2023, you can ask us to:</p>
      <ul>
        <li>tell you what personal data we hold about you and how we use it;</li>
        <li>correct, complete or update it;</li>
        <li>erase it once it is no longer needed;</li>
        <li>stop using it, by withdrawing your consent;</li>
        <li>let someone you nominate exercise these rights for you if you are unable to.</li>
      </ul>
      <p>
        To make a request, or to raise a grievance about how we handle your data, write to
        <a :href="`mailto:${email}`">{{ email }}</a> or use our <NuxtLink to="/contact">contact form</NuxtLink>.
        If you are not satisfied with our response, you can complain to the Data Protection Board of India.
      </p>
    </section>

    <section id="security">
      <h2>Security</h2>
      <p>
        The website is served over an encrypted connection (HTTPS), and enquiries are seen only by the people at
        Oretto who need them to respond. No way of sending or storing data is completely secure, but we take
        reasonable steps to protect the data we hold.
      </p>
    </section>

    <section id="children">
      <h2>Children</h2>
      <p>
        This website is not meant for children under 18, and we do not knowingly collect their personal data. If
        you believe a child has sent us their details, please contact us and we will delete them.
      </p>
    </section>

    <section id="changes">
      <h2>Changes to this policy</h2>
      <p>If we change how we handle personal data, we will update this page and the date at the top.</p>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <p>
        Oretto LLP<br>
        <template v-if="contact?.address">{{ contact.address }}<br></template>
        <a :href="`mailto:${email}`">{{ email }}</a>
      </p>
    </section>
  </LegalDocument>
</template>

<script setup lang="ts">
const updated  = '17 December 2026'
const sections = [
  { id: 'who-we-are',           title: 'Who we are' },
  { id: 'what-we-collect',      title: 'What we collect' },
  { id: 'how-we-use-it',        title: 'How we use it' },
  { id: 'who-we-share-it-with', title: 'Who we share it with' },
  { id: 'cookies',              title: 'Cookies' },
  { id: 'how-long-we-keep-it',  title: 'How long we keep it' },
  { id: 'your-rights',          title: 'Your rights' },
  { id: 'security',             title: 'Security' },
  { id: 'children',             title: 'Children' },
  { id: 'changes',              title: 'Changes to this policy' },
  { id: 'contact',              title: 'Contact' },
]

const contact = await useSiteContact()
const email   = computed(() => contact.value?.email || 'hello@oretto.com')

useSeoMeta({
  title:       'Privacy Policy — Oretto',
  description: 'How Oretto LLP handles personal data sent through oretto.com: what we collect, why, who we share it with, and your rights.',
})
</script>
