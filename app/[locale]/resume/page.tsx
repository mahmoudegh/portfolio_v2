import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/src/components/header";
import { getLanguageAlternates, isLocale, site } from "@/src/data/site";
import { getMessages } from "@/src/data/translations";
import { CvDocument } from "@/src/components/cv-document";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const isArabic = rawLocale === "ar";
  const ownerName = isArabic ? "محمود جلال" : site.name;
  const title = isArabic ? "السيرة الذاتية" : "Resume";
  const description = isArabic
    ? "تصفح أو حمل السيرة الذاتية بصيغة PDF لمحمود جلال"
    : "View or download Mahmoud Galal’s resume as a PDF.";

  return {
    title,
    description,
    alternates: {
      canonical: `/${rawLocale}/resume`,
      languages: getLanguageAlternates("/resume"),
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "profile",
      url: `${site.url}/${rawLocale}/resume`,
      title: `${title} | ${ownerName}`,
      description,
      images: [{ url: "/images/cv_link.jpg", alt: isArabic ? "تحميل السيرة الذاتية لمحمود جلال" : "Mahmoud Galal CV download", width: 1200, height: 630 }],
      locale: rawLocale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: rawLocale === "ar" ? ["en_US"] : ["ar_EG"],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${ownerName}`, description, images: [{ url: "/images/cv_link.jpg", width: 1200, height: 630 }] },
  };
}

export default async function ResumePage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const text = getMessages(rawLocale);
  const isArabic = rawLocale === "ar";
  const downloadUrl = isArabic ? "/cv-file/ar" : "/cv-file";
  const downloadFilename = isArabic
    ? "mahmoud_galal_frontend_web_developer_cv_ar.pdf"
    : "mahmoud_galal_frontend_web_developer_cv.pdf";

  return (
    <>
      <Header locale={rawLocale} path="/resume" />
      <main className="resume-page page-transition box-border min-h-screen w-full min-w-0 max-w-full overflow-x-clip bg-background px-4 pb-32 pt-16 sm:px-6">
        <h1 className="sr-only">{text.resume}</h1>
        <div className="mx-auto w-full min-w-0 max-w-5xl overflow-hidden">
          <CvDocument locale={rawLocale} />
        </div>
      </main>
      <a
        href={downloadUrl}
        download={downloadFilename}
        className="resume-download fixed bottom-6 right-6 z-[60] rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background shadow-lg transition-opacity hover:opacity-80"
      >
        {text.downloadCv}
      </a>
    </>
  );
}
