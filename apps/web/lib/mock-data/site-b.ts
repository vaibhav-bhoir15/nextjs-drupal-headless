import type { SiteMockData } from "./types";

/**
 * Mock data for Site B - Healthcare/Medical Services
 * This matches Drupal's JSON:API response structure
 */
export const siteBData: SiteMockData = {
  homepage: {
    type: "node--page",
    id: "site-b-home-456",
    drupal_internal__nid: 2,
    title: "Welcome to HealthCare Plus",
    created: new Date().toISOString(),
    changed: new Date().toISOString(),
    status: true,
    path: {
      alias: "/",
      pid: 2,
      langcode: "en",
    },
    body: {
      value: `<div class="space-y-6">
        <p class="text-xl">Your partner in comprehensive healthcare solutions.</p>
        <p>HealthCare Plus provides world-class medical services with compassion, innovation, and excellence.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Our Specialties</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Primary Care & Family Medicine</li>
          <li>Specialized Cardiology Services</li>
          <li>Advanced Diagnostic Imaging</li>
          <li>Telemedicine & Remote Consultations</li>
          <li>Preventive Health Programs</li>
        </ul>
        <p class="mt-6 text-sm text-gray-600">Committed to your health and well-being since 1995.</p>
      </div>`,
      format: "full_html",
      processed: `<div class="space-y-6">
        <p class="text-xl">Your partner in comprehensive healthcare solutions.</p>
        <p>HealthCare Plus provides world-class medical services with compassion, innovation, and excellence.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Our Specialties</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Primary Care & Family Medicine</li>
          <li>Specialized Cardiology Services</li>
          <li>Advanced Diagnostic Imaging</li>
          <li>Telemedicine & Remote Consultations</li>
          <li>Preventive Health Programs</li>
        </ul>
        <p class="mt-6 text-sm text-gray-600">Committed to your health and well-being since 1995.</p>
      </div>`,
      summary: "Comprehensive healthcare services and medical excellence",
    },
  },

  articles: [
    {
      type: "node--article",
      id: "site-b-article-1",
      drupal_internal__nid: 301,
      title: "Understanding Heart Health: Prevention Tips",
      created: new Date(Date.now() - 86400000 * 3).toISOString(),
      changed: new Date(Date.now() - 86400000 * 3).toISOString(),
      status: true,
      path: {
        alias: "/blog/heart-health-prevention",
        pid: 301,
        langcode: "en",
      },
      body: {
        value: "Discover essential tips for maintaining cardiovascular health and preventing heart disease.",
        format: "full_html",
        processed: "<p>Discover essential tips for maintaining cardiovascular health and preventing heart disease.</p>",
        summary: "Expert advice on heart disease prevention and healthy living.",
      },
      field_tags: [
        { id: "tag-10", name: "Cardiology", drupal_internal__tid: 10 },
        { id: "tag-11", name: "Prevention", drupal_internal__tid: 11 },
      ],
    },
    {
      type: "node--article",
      id: "site-b-article-2",
      drupal_internal__nid: 302,
      title: "The Future of Telemedicine",
      created: new Date(Date.now() - 86400000 * 6).toISOString(),
      changed: new Date(Date.now() - 86400000 * 6).toISOString(),
      status: true,
      path: {
        alias: "/blog/future-of-telemedicine",
        pid: 302,
        langcode: "en",
      },
      body: {
        value: "How virtual healthcare is transforming patient care and accessibility.",
        format: "full_html",
        processed: "<p>How virtual healthcare is transforming patient care and accessibility.</p>",
        summary: "The growing role of telemedicine in modern healthcare.",
      },
      field_tags: [
        { id: "tag-12", name: "Telemedicine", drupal_internal__tid: 12 },
        { id: "tag-13", name: "Technology", drupal_internal__tid: 13 },
      ],
    },
    {
      type: "node--article",
      id: "site-b-article-3",
      drupal_internal__nid: 303,
      title: "Nutrition Guidelines for a Healthy Lifestyle",
      created: new Date(Date.now() - 86400000 * 9).toISOString(),
      changed: new Date(Date.now() - 86400000 * 9).toISOString(),
      status: true,
      path: {
        alias: "/blog/nutrition-guidelines",
        pid: 303,
        langcode: "en",
      },
      body: {
        value: "Evidence-based nutrition advice for maintaining optimal health and wellness.",
        format: "full_html",
        processed: "<p>Evidence-based nutrition advice for maintaining optimal health and wellness.</p>",
        summary: "Professional dietary recommendations for better health.",
      },
      field_tags: [
        { id: "tag-14", name: "Nutrition", drupal_internal__tid: 14 },
        { id: "tag-15", name: "Wellness", drupal_internal__tid: 15 },
      ],
    },
    {
      type: "node--article",
      id: "site-b-article-4",
      drupal_internal__nid: 304,
      title: "Annual Health Screenings: What You Need to Know",
      created: new Date(Date.now() - 86400000 * 12).toISOString(),
      changed: new Date(Date.now() - 86400000 * 12).toISOString(),
      status: true,
      path: {
        alias: "/blog/annual-health-screenings",
        pid: 304,
        langcode: "en",
      },
      body: {
        value: "Stay proactive about your health with regular screenings and check-ups.",
        format: "full_html",
        processed: "<p>Stay proactive about your health with regular screenings and check-ups.</p>",
        summary: "Guide to essential health screenings by age and risk factors.",
      },
      field_tags: [
        { id: "tag-11", name: "Prevention", drupal_internal__tid: 11 },
        { id: "tag-16", name: "Diagnostics", drupal_internal__tid: 16 },
      ],
    },
  ],

  pages: {
    "/about-us": {
      type: "node--page",
      id: "site-b-page-about",
      drupal_internal__nid: 401,
      title: "About HealthCare Plus",
      created: new Date(Date.now() - 86400000 * 40).toISOString(),
      changed: new Date(Date.now() - 86400000 * 7).toISOString(),
      status: true,
      path: {
        alias: "/about-us",
        pid: 401,
        langcode: "en",
      },
      body: {
        value: "About HealthCare Plus",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Our Medical Center</h2>
          <p>HealthCare Plus has been serving the community with exceptional medical care for nearly three decades.</p>
          <h3>Our Mission</h3>
          <p>To provide compassionate, patient-centered healthcare that improves lives and strengthens our community.</p>
          <h3>Our Services</h3>
          <ul>
            <li>Primary Care & Family Medicine</li>
            <li>Cardiology & Heart Care</li>
            <li>Diagnostic Imaging & Lab Services</li>
            <li>Telemedicine Consultations</li>
            <li>Preventive Care Programs</li>
          </ul>
        </div>`,
        summary: "Learn about HealthCare Plus and our commitment to your health.",
      },
    },
    "/services": {
      type: "node--page",
      id: "site-b-page-services",
      drupal_internal__nid: 402,
      title: "Medical Services",
      created: new Date(Date.now() - 86400000 * 35).toISOString(),
      changed: new Date(Date.now() - 86400000 * 4).toISOString(),
      status: true,
      path: {
        alias: "/services",
        pid: 402,
        langcode: "en",
      },
      body: {
        value: "Comprehensive medical services",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Healthcare Services</h2>
          <div class="space-y-6">
            <div>
              <h3>Primary Care</h3>
              <p>Comprehensive family medicine for all ages</p>
            </div>
            <div>
              <h3>Cardiology</h3>
              <p>Advanced heart care and cardiovascular diagnostics</p>
            </div>
            <div>
              <h3>Telemedicine</h3>
              <p>Virtual consultations from the comfort of your home</p>
            </div>
            <div>
              <h3>Preventive Programs</h3>
              <p>Annual screenings and wellness check-ups</p>
            </div>
          </div>
        </div>`,
        summary: "Explore our comprehensive medical services.",
      },
    },
    "/contact": {
      type: "node--page",
      id: "site-b-page-contact",
      drupal_internal__nid: 403,
      title: "Contact HealthCare Plus",
      created: new Date(Date.now() - 86400000 * 22).toISOString(),
      changed: new Date(Date.now() - 86400000 * 2).toISOString(),
      status: true,
      path: {
        alias: "/contact",
        pid: 403,
        langcode: "en",
      },
      body: {
        value: "Contact HealthCare Plus",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Schedule an Appointment</h2>
          <p>Our team is here to provide you with exceptional care.</p>
          <div class="bg-green-50 p-6 rounded-lg my-8">
            <h3>HealthCare Plus Medical Center</h3>
            <p><strong>Email:</strong> appointments@healthcareplus.example.com</p>
            <p><strong>Phone:</strong> +1 (555) 200-3000</p>
            <p><strong>Emergency:</strong> +1 (555) 200-9999</p>
            <p><strong>Location:</strong> Boston, MA 02115</p>
            <p class="mt-4 text-sm"><em>New patients welcome. Most insurance plans accepted.</em></p>
          </div>
        </div>`,
        summary: "Contact us to schedule your appointment.",
      },
    },
  },
};
