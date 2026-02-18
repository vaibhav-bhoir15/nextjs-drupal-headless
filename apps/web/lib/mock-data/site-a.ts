import type { SiteMockData } from "./types";

/**
 * Mock data for Site A - Technology/Software Company
 * This matches Drupal's JSON:API response structure
 */
export const siteAData: SiteMockData = {
  homepage: {
    type: "node--page",
    id: "site-a-home-123",
    drupal_internal__nid: 1,
    title: "Welcome to TechCorp Solutions",
    created: new Date().toISOString(),
    changed: new Date().toISOString(),
    status: true,
    path: {
      alias: "/",
      pid: 1,
      langcode: "en",
    },
    body: {
      value: `<div class="space-y-6">
        <p class="text-xl">Leading the future of enterprise software solutions.</p>
        <p>TechCorp Solutions specializes in building scalable, cloud-native applications that drive business transformation.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Our Expertise</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Cloud Architecture & Migration</li>
          <li>Microservices Development</li>
          <li>DevOps & CI/CD Automation</li>
          <li>AI & Machine Learning Integration</li>
          <li>API Development & Integration</li>
        </ul>
        <p class="mt-6 text-sm text-gray-600">Trusted by Fortune 500 companies worldwide.</p>
      </div>`,
      format: "full_html",
      processed: `<div class="space-y-6">
        <p class="text-xl">Leading the future of enterprise software solutions.</p>
        <p>TechCorp Solutions specializes in building scalable, cloud-native applications that drive business transformation.</p>
        <h2 class="text-2xl font-bold mt-8 mb-4">Our Expertise</h2>
        <ul class="list-disc pl-6 space-y-2">
          <li>Cloud Architecture & Migration</li>
          <li>Microservices Development</li>
          <li>DevOps & CI/CD Automation</li>
          <li>AI & Machine Learning Integration</li>
          <li>API Development & Integration</li>
        </ul>
        <p class="mt-6 text-sm text-gray-600">Trusted by Fortune 500 companies worldwide.</p>
      </div>`,
      summary: "Enterprise software solutions and cloud architecture",
    },
  },

  articles: [
    {
      type: "node--article",
      id: "site-a-article-1",
      drupal_internal__nid: 101,
      title: "Migrating to Microservices Architecture",
      created: new Date(Date.now() - 86400000 * 2).toISOString(),
      changed: new Date(Date.now() - 86400000 * 2).toISOString(),
      status: true,
      path: {
        alias: "/blog/migrating-to-microservices",
        pid: 101,
        langcode: "en",
      },
      body: {
        value: "Learn how to successfully migrate your monolithic application to microservices architecture.",
        format: "full_html",
        processed: "<p>Learn how to successfully migrate your monolithic application to microservices architecture.</p>",
        summary: "A comprehensive guide to microservices migration strategies.",
      },
      field_tags: [
        { id: "tag-1", name: "Architecture", drupal_internal__tid: 1 },
        { id: "tag-2", name: "Microservices", drupal_internal__tid: 2 },
      ],
    },
    {
      type: "node--article",
      id: "site-a-article-2",
      drupal_internal__nid: 102,
      title: "Cloud-Native Development Best Practices",
      created: new Date(Date.now() - 86400000 * 5).toISOString(),
      changed: new Date(Date.now() - 86400000 * 5).toISOString(),
      status: true,
      path: {
        alias: "/blog/cloud-native-development",
        pid: 102,
        langcode: "en",
      },
      body: {
        value: "Discover best practices for building cloud-native applications with Kubernetes and Docker.",
        format: "full_html",
        processed: "<p>Discover best practices for building cloud-native applications with Kubernetes and Docker.</p>",
        summary: "Essential patterns for modern cloud development.",
      },
      field_tags: [
        { id: "tag-3", name: "Cloud", drupal_internal__tid: 3 },
        { id: "tag-4", name: "DevOps", drupal_internal__tid: 4 },
      ],
    },
    {
      type: "node--article",
      id: "site-a-article-3",
      drupal_internal__nid: 103,
      title: "AI Integration in Enterprise Applications",
      created: new Date(Date.now() - 86400000 * 8).toISOString(),
      changed: new Date(Date.now() - 86400000 * 8).toISOString(),
      status: true,
      path: {
        alias: "/blog/ai-integration-enterprise",
        pid: 103,
        langcode: "en",
      },
      body: {
        value: "Integrate artificial intelligence and machine learning into your existing business applications.",
        format: "full_html",
        processed: "<p>Integrate artificial intelligence and machine learning into your existing business applications.</p>",
        summary: "Practical approaches to AI/ML in enterprise software.",
      },
      field_tags: [
        { id: "tag-5", name: "AI/ML", drupal_internal__tid: 5 },
        { id: "tag-6", name: "Innovation", drupal_internal__tid: 6 },
      ],
    },
  ],

  pages: {
    "/about-us": {
      type: "node--page",
      id: "site-a-page-about",
      drupal_internal__nid: 201,
      title: "About TechCorp Solutions",
      created: new Date(Date.now() - 86400000 * 30).toISOString(),
      changed: new Date(Date.now() - 86400000 * 5).toISOString(),
      status: true,
      path: {
        alias: "/about-us",
        pid: 201,
        langcode: "en",
      },
      body: {
        value: "About TechCorp Solutions",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Our Company</h2>
          <p>TechCorp Solutions has been at the forefront of enterprise software development for over 15 years.</p>
          <h3>Our Mission</h3>
          <p>To empower businesses with cutting-edge technology solutions that drive innovation and growth.</p>
          <h3>What We Do</h3>
          <ul>
            <li>Enterprise Software Development</li>
            <li>Cloud Architecture Consulting</li>
            <li>Digital Transformation</li>
            <li>Technical Training & Workshops</li>
          </ul>
        </div>`,
        summary: "Learn more about TechCorp Solutions.",
      },
    },
    "/services": {
      type: "node--page",
      id: "site-a-page-services",
      drupal_internal__nid: 202,
      title: "Our Services",
      created: new Date(Date.now() - 86400000 * 25).toISOString(),
      changed: new Date(Date.now() - 86400000 * 3).toISOString(),
      status: true,
      path: {
        alias: "/services",
        pid: 202,
        langcode: "en",
      },
      body: {
        value: "Professional technology services",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Technology Services</h2>
          <div class="space-y-6">
            <div>
              <h3>Cloud Migration</h3>
              <p>Seamless migration to AWS, Azure, or Google Cloud Platform</p>
            </div>
            <div>
              <h3>Microservices Architecture</h3>
              <p>Design and implement scalable microservices solutions</p>
            </div>
            <div>
              <h3>DevOps Automation</h3>
              <p>CI/CD pipelines and infrastructure as code</p>
            </div>
          </div>
        </div>`,
        summary: "Explore our technology consulting services.",
      },
    },
    "/contact": {
      type: "node--page",
      id: "site-a-page-contact",
      drupal_internal__nid: 203,
      title: "Contact TechCorp",
      created: new Date(Date.now() - 86400000 * 20).toISOString(),
      changed: new Date(Date.now() - 86400000 * 1).toISOString(),
      status: true,
      path: {
        alias: "/contact",
        pid: 203,
        langcode: "en",
      },
      body: {
        value: "Get in touch with TechCorp Solutions",
        format: "full_html",
        processed: `<div class="prose prose-lg">
          <h2>Contact Us</h2>
          <p>Let&apos;s discuss how we can help transform your business.</p>
          <div class="bg-blue-50 p-6 rounded-lg my-8">
            <h3>TechCorp Solutions HQ</h3>
            <p><strong>Email:</strong> contact@techcorp.example.com</p>
            <p><strong>Phone:</strong> +1 (555) 100-2000</p>
            <p><strong>Location:</strong> San Francisco, CA 94105</p>
          </div>
        </div>`,
        summary: "Contact TechCorp Solutions for enterprise software consulting.",
      },
    },
  },
};
