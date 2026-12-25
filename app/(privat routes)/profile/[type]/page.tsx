import Container from "@/components/Container/Container";
import ProfileNavigation from "@/components/ProfileNavigation/ProfileNavigation";
import css from "./ProfilePage.module.css";
import { Metadata } from "next";

const SITE_URL = process.env.SITE_URL || "/";

export async function generateMetadata({
  params,
}: ProfilePageProps): Promise<Metadata> {
  const { type } = await params;
  return {
    metadataBase: new URL(SITE_URL),
    title: "My profile",
    description: `My ${type} recipes`,
    openGraph: {
      title: "My profile",
      description: `My ${type} recipes`,
      url: `${SITE_URL}/profile/${type}`,
      siteName: "Yumio",
      images: [
        {
          url: "https://res.cloudinary.com/rvojizer/image/upload/v1793620526/main_picture.jpg.png",
          width: 1200,
          height: 630,
          alt: `My ${type} recipes`,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: "My profile",
      description: `My ${type} recipes`,
      images: [
        "https://res.cloudinary.com/rvojizer/image/upload/v1793620526/main_picture.jpg.png",
      ],
    },
  };
}

interface ProfilePageProps {
  params: Promise<{ type: string }>;
}

export default function ProfilePage() {
  return (
    <Container className={css.container}>
      <ProfileNavigation />
    </Container>
  );
}
