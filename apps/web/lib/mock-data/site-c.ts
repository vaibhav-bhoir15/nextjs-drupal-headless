import type { SiteMockData } from "./types";

/**
 * Mock data for Site C - Education/University
 * This matches Drupal's JSON:API response structure
 */
export const siteCData: SiteMockData = {
  homepage: {
    type: "node--page",
    id: "site-c-home-789",
    drupal_internal__nid: 3,
    title: "Welcome to Riverside University",
    created: new Date().toISOString(),
    changed: new Date().toISOString(),
    status: true,
    path: {
      alias: "/",
      pid: 3,
      langcode: "en",
    },
    body: {
      value: `<div class="space-y-6">
        <p class="text-xl">Empowering minds, shaping futures since 1892.</p>
        <p>Riverside University is a leading institution of higher education committed to academic excellence, groundbreaking research, and community engagement.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Academic Programs</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Computer Science & Engineering</li>
          <li>Business & Economics</li>
          <li>Life Sciences & Medicine</li>
          <li>Arts & Humanities</li>
          <li>Environmental Studies</li>
        </ul>
        <p class="mt-6 text-sm text-gray-600">Ranked among the top 50 universities nationally.</p>
      </div>`,
      format: "full_html",
      processed: `<div class="space-y-6">
        <p class="text-xl">Empowering minds, shaping futures since 1892.</p>
        <p>Riverside University is a leading institution of higher education committed to academic excellence, groundbreaking research, and community engagement.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Academic Programs</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Computer Science & Engineering</li>
          <li>Business & Economics</li>
          <li>Life Sciences & Medicine</li>
          <li>Arts & Humanities</li>
          <li>Environmental Studies</li>
        </ul>
        <p class="mt-6 text-sm text-gray-600">Ranked among the top 50 universities nationally.</p>
      </div>`,
      summary: "Premier university education and research excellence",
    },
  },

  articles: [
    {
      type: "node--article",
      id: "site-c-article-1",
      drupal_internal__nid: 501,
      title: "Fall 2026 Admissions Now Open",
      created: new Date(Date.now() - 86400000 * 1).toISOString(),
      changed: new Date(Date.now() - 86400000 * 1).toISOString(),
      status: true,
      path: {
        alias: "/blog/fall-2026-admissions",
        pid: 501,
        langcode: "en",
      },
      body: {
        value: "Applications for Fall 2026 are now being accepted across all undergraduate and graduate programs.",
        format: "full_html",
        processed: "<p>Applications for Fall 2026 are now being accepted across all undergraduate and graduate programs.</p>",
        summary: "Join our community of scholars - apply today!",
      },
      field_tags: [
        { id: "tag-20", name: "Admissions", drupal_internal__tid: 20 },
        { id: "tag-21", name: "News", drupal_internal__tid: 21 },
      ],
    },
    {
      type: "node--article",
      id: "site-c-article-2",
      drupal_internal__nid: 502,
      title: "Research Breakthrough in Renewable Energy",
      created: new Date(Date.now() - 86400000 * 4).toISOString(),
      changed: new Date(Date.now() - 86400000 * 4).toISOString(),
      status: true,
      path: {
        alias: "/blog/renewable-energy-research",
        pid: 502,
        langcode: "en",
      },
      body: {
        value: "Riverside researchers develop innovative solar panel technology with 40% efficiency improvement.",
        format: "full_html",
        processed: "<p>Riverside researchers develop innovative solar panel technology with 40% efficiency improvement.</p>",
        summary: "Groundbreaking discovery in sustainable energy solutions.",
      },
      field_tags: [
        { id: "tag-22", name: "Research", drupal_internal__tid: 22 },
        { id: "tag-23", name: "Environment", drupal_internal__tid: 23 },
      ],
    },
    {
      type: "node--article",
      id: "site-c-article-3",
      drupal_internal__nid: 503,
      title: "New Computer Science Building Opens",
      created: new Date(Date.now() - 86400000 * 7).toISOString(),
      changed: new Date(Date.now() - 86400000 * 7).toISOString(),
      status: true,
      path: {
        alias: "/blog/new-cs-building",
        pid: 503,
        langcode: "en",
      },
      body: {
        value: "State-of-the-art facility features AI labs, maker spaces, and collaborative learning environments.",
        format: "full_html",
        processed: "<p>State-of-the-art facility features AI labs, maker spaces, and collaborative learning environments.</p>",
        summary: "Cutting-edge infrastructure for tomorrow's tech leaders.",
      },
      field_tags: [
        { id: "tag-24", name: "Campus", drupal_internal__tid: 24 },
        { id: "tag-25", name: "Technology", drupal_internal__tid: 25 },
      ],
    },
    {
      type: "node--article",
      id: "site-c-article-4",
      drupal_internal__nid: 504,
      title: "Study Abroad Programs Expand to 45 Countries",
      created: new Date(Date.now() - 86400000 * 11).toISOString(),
      changed: new Date(Date.now() - 86400000 * 11).toISOString(),
      status: true,
      path: {
        alias: "/blog/study-abroad-expansion",
        pid: 504,
        langcode: "en",
      },
      body: {
        value: "Experience global education with expanded opportunities across six continents.",
        format: "full_html",
        processed: "<p>Experience global education with expanded opportunities across six continents.</p>",
        summary: "International education opportunities for all students.",
      },
      field_tags: [
        { id: "tag-26", name: "International", drupal_internal__tid: 26 },
        { id: "tag-21", name: "News", drupal_internal__tid: 21 },
      ],
    },
  ],

  pages: {
    "/about-us": {
      type: "node--page",
      id: "site-c-page-about",
      drupal_internal__nid: 601,
      title: "About Riverside University",
      created: new Date(Date.now() - 86400000 * 50).toISOString(),
      changed: new Date(Date.now() - 86400000 * 8).toISOString(),
      status: true,
      path: {
        alias: "/about-us",
        pid: 601,
        langcode: "en",
      },
      body: {
        value: "About Riverside University",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Our Institution</h2>
          <p>Founded in 1892, Riverside University has been at the forefront of higher education for over 130 years.</p>
          <h3>Our Mission</h3>
          <p>To advance knowledge through innovative research, excellent teaching, and meaningful community engagement.</p>
          <h3>Rankings & Achievements</h3>
          <ul>
            <li>Top 50 National Universities (US News)</li>
            <li>R1 Research Classification</li>
            <li>15,000+ undergraduate students</li>
            <li>5,000+ graduate students</li>
            <li>800+ faculty members</li>
          </ul>
        </div>`,
        summary: "Discover Riverside University's history and mission.",
      },
    },
    "/services": {
      type: "node--page",
      id: "site-c-page-services",
      drupal_internal__nid: 602,
      title: "Academic Programs",
      created: new Date(Date.now() - 86400000 * 45).toISOString(),
      changed: new Date(Date.now() - 86400000 * 6).toISOString(),
      status: true,
      path: {
        alias: "/services",
        pid: 602,
        langcode: "en",
      },
      body: {
        value: "Academic programs and student services",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Programs & Services</h2>
          <div class="space-y-6">
            <div>
              <h3>Undergraduate Programs</h3>
              <p>70+ majors across arts, sciences, and professional schools</p>
            </div>
            <div>
              <h3>Graduate Studies</h3>
              <p>Master's and doctoral programs in cutting-edge fields</p>
            </div>
            <div>
              <h3>Research Opportunities</h3>
              <p>Hands-on research experience with world-class faculty</p>
            </div>
            <div>
              <h3>Career Services</h3>
              <p>Internships, job placement, and professional development</p>
            </div>
          </div>
        </div>`,
        summary: "Explore our academic programs and student services.",
      },
    },
    "/contact": {
      type: "node--page",
      id: "site-c-page-contact",
      drupal_internal__nid: 603,
      title: "Contact Riverside University",
      created: new Date(Date.now() - 86400000 * 28).toISOString(),
      changed: new Date(Date.now() - 86400000 * 3).toISOString(),
      status: true,
      path: {
        alias: "/contact",
        pid: 603,
        langcode: "en",
      },
      body: {
        value: "Contact Riverside University",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Get In Touch</h2>
          <p>We&apos;re here to answer your questions about academics, admissions, and campus life.</p>
          <div class="bg-purple-50 p-6 rounded-lg my-8">
            <h3>Riverside University</h3>
            <p><strong>Admissions:</strong> admissions@riverside.edu</p>
            <p><strong>General Inquiries:</strong> info@riverside.edu</p>
            <p><strong>Phone:</strong> +1 (555) 300-4000</p>
            <p><strong>Campus Address:</strong> 1234 College Ave, Portland, OR 97201</p>
            <p class="mt-4"><a href="#" class="text-purple-600 hover:underline">Schedule a campus tour →</a></p>
          </div>
        </div>`,
        summary: "Contact us for admissions and general inquiries.",
      },
    },
  },
};
