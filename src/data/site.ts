export const siteName = "H.O.P.E.S.S.";
export const fullName = "Homes of Personal Enrichment & Sobriety Services";
export const legalName = "BBC Scottsdale LLC";
export const dba = "HOPESS";
export const npi = "1437842630";
export const siteUrl = "https://www.myhopess.com";

export const phone = "(480) 660-5775";
export const phoneHref = "tel:+14806605775";
export const admissionsEmail = "admissions@hopess.com";
export const operationsEmail = "operations@myhopess.com";
export const referralEmail = "zperrino@hopess.com";
export const referralContactName = "Zach Perrino";

export const address = {
  street: "40 E. Indianola Ave",
  suite: "Suite 100",
  city: "Phoenix",
  state: "AZ",
  zip: "85012"
};

export const streetLine = `${address.street}, ${address.suite}`;
export const cityLine = `${address.city}, ${address.state} ${address.zip}`;
export const fullAddress = `${streetLine}, ${cityLine}`;
export const mapQuery = "40 E Indianola Ave Suite 100, Phoenix, AZ 85012";
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

export const social = {
  linkedin: "https://www.linkedin.com/company/myhopess/",
  facebook: "https://www.facebook.com/myhopess/"
};

export const programs = [
  {
    title: "Residential Treatment",
    href: "/residential-treatment-phoenix/",
    badge: "90-day care",
    summary:
      "Adult residential alcohol and drug treatment in a safe, supportive home atmosphere with 24/7 staff support, individualized goals, and daily recovery structure."
  },
  {
    title: "Intensive Outpatient Program",
    href: "/intensive-outpatient-program-phoenix/",
    badge: "New Program",
    summary:
      "Structured, compassionate, evidence-based outpatient support for people continuing recovery while maintaining responsibilities at home, work, or in the community."
  },
  {
    title: "Individual Therapy",
    href: "/individual-therapy/",
    summary:
      "One-on-one therapy used as a foundation for substance use recovery, mental health stabilization, personal goals, and individualized treatment planning."
  },
  {
    title: "Group Therapy",
    href: "/group-therapy/",
    summary:
      "Facilitated group process, relapse prevention, education, connection, and recovery skill-building with people working through similar experiences."
  },
  {
    title: "Grief & Trauma Therapy",
    href: "/grief-and-trauma-therapy/",
    summary:
      "Specialized support for grief and trauma concerns, recognizing that loss and trauma can bring sadness, anger, shock, guilt, helplessness, and other painful responses."
  },
  {
    title: "Ketamine-Assisted Therapy",
    href: "/ketamine-assisted-therapy-phoenix/",
    badge: "Coming Soon",
    summary:
      "Educational pre-launch information only while licensing, staffing, medical review, and certification requirements are confirmed."
  }
];

export const ahcccsMark = {
  name: "AHCCCS",
  detail: "Arizona Medicaid",
  src: "/insurance/ahcccs.png",
  alt: "AHCCCS"
};

export const acceptedPlans = [
  {
    name: "Mercy Care",
    detail: "Accepted AHCCCS plan",
    src: "/insurance/mercy-care.svg",
    alt: "Mercy Care"
  },
  {
    name: "Banner University Family Care",
    detail: "Accepted AHCCCS plan",
    src: "/insurance/banner-university-family-care.webp",
    alt: "Banner University Family Care"
  },
  {
    name: "American Indian Health Program (AIHP)",
    detail: "Accepted AHCCCS plan",
    src: "/insurance/aihp-navajo-seal.png",
    alt: "American Indian Health Program (AIHP)"
  }
];

export const insuranceShort =
  "AHCCCS plans only: Mercy Care, Banner University Family Care, and AIHP. Private insurance is not accepted.";

export const insuranceSummary =
  "H.O.P.E.S.S. accepts AHCCCS (Arizona Medicaid) plans only: Mercy Care, Banner University Family Care, and American Indian Health Program (AIHP). Private insurance is not accepted. Coverage and program eligibility are confirmed individually and are not guaranteed.";

export const admissionsSteps = [
  {
    title: "Call",
    body: "Call 24/7 to talk with H.O.P.E.S.S. about what is happening now and what level of care may be the right next step."
  },
  {
    title: "Review fit",
    body: "The team reviews treatment needs, insurance or payment questions, and whether residential, IOP, therapy, or another support path fits best."
  },
  {
    title: "Coordinate care",
    body: "If H.O.P.E.S.S. is a fit, intake helps coordinate arrival, expectations, what to bring, and the first day of care."
  }
];

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalOrganization", "LocalBusiness"],
    name: siteName,
    legalName,
    alternateName: [dba, fullName, "HOPESS"],
    url: `${siteUrl}/`,
    telephone: "+1-480-660-5775",
    email: admissionsEmail,
    image: `${siteUrl}/indianola-facility.jpg`,
    logo: `${siteUrl}/hopess-logo.svg`,
    description:
      "Homes of Personal Enrichment & Sobriety Services is a behavioral health residential facility in Phoenix, Arizona, providing adult residential treatment, intensive outpatient care, and therapy.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "40 E. Indianola Ave, Suite 100",
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
      addressCountry: "US"
    },
    identifier: {
      "@type": "PropertyValue",
      propertyID: "NPI",
      value: npi
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59"
    },
    areaServed: {
      "@type": "City",
      name: "Phoenix",
      addressRegion: "AZ"
    },
    hasMap: mapUrl,
    sameAs: [social.linkedin, social.facebook]
  };
}
