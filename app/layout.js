import "./globals.css";

export const metadata = {
  title: "Shabbir | Web Developer & AI Automation Expert (React, Next.js, Node.js)",
  description:
    "Shabbir is a freelance web developer and AI automation expert. I design and build fast, responsive websites and web apps with React, Next.js, Node.js, MongoDB and Firebase.",
  keywords: ["web developer", "freelance web developer", "AI automation expert", "React developer", "Next.js developer", "Node.js", "Python", "Docker", "AWS", "MongoDB", "Firebase", "website design", "landing page", "portfolio", "Shabbir"],
  authors: [{ name: "Shabbir" }],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    siteName: "Shabbir",
    title: "Shabbir | Web Developer & AI Automation Expert",
    description: "Fast, responsive websites and web apps built with React, Next.js and Node.js, plus AI automation that saves hours of repeat work.",
  },
  twitter: {
    card: "summary",
    title: "Shabbir | Web Developer & AI Automation Expert",
    description: "Fast, responsive websites and web apps built with React, Next.js and Node.js, plus AI automation.",
  },
};

export const viewport = { themeColor: "#000000", width: "device-width", initialScale: 1 };

const jsonLd = {"@context": "https://schema.org", "@graph": [{"@type": "Person", "name": "Shabbir", "jobTitle": "Web Developer and AI Automation Expert", "email": "mailto:shabbir12012003@gmail.com", "sameAs": ["https://github.com/shabbircoder"], "knowsAbout": ["Web development", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "Firebase", "Tailwind CSS", "Python", "Docker", "AWS", "AI automation", "OpenAI", "Claude"]}, {"@type": "ProfessionalService", "name": "Shabbir - Web Development and AI Automation", "description": "Website design, web app development and AI automation for businesses and founders.", "serviceType": ["Website design", "Web development", "Landing pages", "AI automation"], "founder": {"@type": "Person", "name": "Shabbir"}}]};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="pre">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body id="b">{children}</body>
    </html>
  );
}
