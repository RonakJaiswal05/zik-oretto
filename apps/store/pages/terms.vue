<template>
  <LegalDocument line1="Terms &" line2="conditions." :updated="updated" :sections="sections">
    <section id="about-these-terms">
      <h2>About these terms</h2>
      <p>
        These terms apply to your use of oretto.com, which is run by Oretto LLP (“Oretto”, “we”, “us”). By using
        the website you accept them. If you do not agree with them, please do not use the website.
      </p>
    </section>

    <section id="using-the-website">
      <h2>Using the website</h2>
      <p>You may browse oretto.com and contact us through it for your own, personal purposes. Please do not:</p>
      <ul>
        <li>use it in any way that breaks the law;</li>
        <li>try to gain unauthorised access to the website, its server or its data, or disrupt how it works;</li>
        <li>copy or collect its content by automated means;</li>
        <li>send us anything unlawful, misleading or harmful.</li>
      </ul>
    </section>

    <section id="our-designs-and-content">
      <h2>Our designs and content</h2>
      <p>
        The designs, photographs, renders, text, logo and other content on oretto.com belong to Oretto or to those
        who license them to us, and are protected by copyright and other intellectual property laws. You may view
        them and share links to the website, but you may not copy, reproduce, adapt or use them commercially
        without our written permission.
      </p>
    </section>

    <section id="pieces-projects-and-images">
      <h2>Pieces, projects and images</h2>
      <p>
        We describe our pieces and projects as accurately as we can, but colours, materials and finishes can look
        different on screen, and individual pieces can vary in detail. Interior renders show design work and may
        differ from the finished space. Some scenes are styled with items that Oretto does not sell. Descriptions,
        collections and availability can change without notice.
      </p>
    </section>

    <section id="enquiries-and-orders">
      <h2>Enquiries and orders</h2>
      <p>
        This website does not show prices or take orders or payments. Sending an enquiry or booking a consultation
        asks us to get in touch with you; it does not create an order or a contract. Any purchase or commission is
        agreed with you separately and in writing, including its price, payment, delivery and any returns.
      </p>
    </section>

    <section id="other-websites">
      <h2>Other websites</h2>
      <p>
        The website may link to other websites and services, such as WhatsApp or our social media pages. We do not
        control them and are not responsible for their content or for how they handle your data.
      </p>
    </section>

    <section id="our-liability">
      <h2>Our liability</h2>
      <p>
        We work to keep oretto.com accurate and available, but we provide it as it is, without a promise that it
        will always be available or free of errors. To the extent the law allows, we are not liable for any
        indirect or consequential loss arising from your use of the website. Nothing in these terms limits any
        liability that cannot be limited under Indian law.
      </p>
    </section>

    <section id="your-personal-data">
      <h2>Your personal data</h2>
      <p>
        How we handle personal data sent through the website is explained in our
        <NuxtLink to="/privacy">privacy policy</NuxtLink>.
      </p>
    </section>

    <section id="changes">
      <h2>Changes</h2>
      <p>
        We may update the website and these terms from time to time. The version on this page, with the date at
        the top, is the one that applies.
      </p>
    </section>

    <section id="governing-law">
      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of India, and the courts of India have jurisdiction over any dispute
        arising from them.
      </p>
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
  { id: 'about-these-terms',          title: 'About these terms' },
  { id: 'using-the-website',          title: 'Using the website' },
  { id: 'our-designs-and-content',    title: 'Our designs and content' },
  { id: 'pieces-projects-and-images', title: 'Pieces, projects and images' },
  { id: 'enquiries-and-orders',       title: 'Enquiries and orders' },
  { id: 'other-websites',             title: 'Other websites' },
  { id: 'our-liability',              title: 'Our liability' },
  { id: 'your-personal-data',         title: 'Your personal data' },
  { id: 'changes',                    title: 'Changes' },
  { id: 'governing-law',              title: 'Governing law' },
  { id: 'contact',                    title: 'Contact' },
]

const contact = await useSiteContact()
const email   = computed(() => contact.value?.email || 'hello@oretto.com')

useSeoMeta({
  title:       'Terms & Conditions — Oretto',
  description: 'The terms that apply to using oretto.com, run by Oretto LLP.',
})
</script>
