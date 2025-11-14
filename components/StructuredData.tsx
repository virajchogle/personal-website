export default function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Viraj Chogle",
    "jobTitle": "Software Engineer & Full-Stack Developer",
    "description": "Full-stack developer with 4+ years of experience building financial and business applications. Specializing in distributed systems, system design, and full-stack modernization.",
    "url": "https://virajchogle.com",
    "sameAs": [
      "https://github.com/virajchogle",
      "https://www.linkedin.com/in/virajchogle",
      "https://leetcode.com/u/virajchogle"
    ],
    "email": "virajchogle@gmail.com",
    "telephone": "+1-631-456-7890",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Stony Brook",
      "addressRegion": "NY",
      "addressCountry": "US"
    },
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "Stony Brook University",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Stony Brook",
          "addressRegion": "NY",
          "addressCountry": "US"
        }
      },
      {
        "@type": "EducationalOrganization",
        "name": "University of Mumbai",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Mumbai",
          "addressCountry": "IN"
        }
      }
    ],
    "knowsAbout": [
      "TypeScript",
      "JavaScript",
      "C#",
      "C++",
      "Go",
      "Python",
      "React",
      "Node.js",
      ".NET Core",
      "AWS",
      "Azure",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "gRPC",
      "Paxos",
      "Raft",
      "Distributed Systems",
      "System Design",
      "Full-Stack Development"
    ]
  };

  const workExperienceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "OrganizationRole",
          "roleName": "Software Developer",
          "startDate": "2022-06",
          "endDate": "2025-05",
          "worksFor": {
            "@type": "Organization",
            "name": "Ingram Micro",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Mumbai",
              "addressCountry": "IN"
            }
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "OrganizationRole",
          "roleName": "Software Engineer",
          "startDate": "2021-06",
          "endDate": "2022-05",
          "worksFor": {
            "@type": "Organization",
            "name": "LTIMindtree",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Mumbai",
              "addressCountry": "IN"
            }
          }
        }
      }
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Viraj Chogle - Software Engineer",
    "url": "https://virajchogle.com",
    "author": {
      "@type": "Person",
      "name": "Viraj Chogle"
    },
    "description": "Personal website of Viraj Chogle, Software Engineer & Full-Stack Developer specializing in distributed systems and enterprise applications."
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workExperienceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

