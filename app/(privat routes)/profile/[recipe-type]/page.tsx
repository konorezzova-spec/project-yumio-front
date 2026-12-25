import Container from "@/components/Container/Container";
import ProfileNavigation from "@/components/ProfileNavigation/ProfileNavigation";
import css from "./ProfilePage.module.css";

export default function ProfilePage() {
  return (
    <Container className={css.container}>
      <ProfileNavigation />
    </Container>
  );
}
