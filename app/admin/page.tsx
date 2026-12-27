import type { Metadata } from "next";
import { UploadDesk } from "@/components/admin/UploadDesk";
import { PageHero } from "@/components/patterns/PageHero";
import { page } from "@/data/admin";

export const metadata: Metadata = {
  title: page.title,
  robots: { index: false, follow: false },
};

/** /admin: private photo and video upload. Not linked from the site, sitemap or menu. */
export default function AdminPage() {
  return (
    <>
      <PageHero title={page.title} lead={page.lead} />
      <div className="container-page pb-20">
        <UploadDesk />
      </div>
    </>
  );
}
