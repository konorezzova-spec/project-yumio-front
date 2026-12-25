"use client";

import Link from "next/link";
import css from "./ProfileNavigation.module.css";
import { usePathname } from "next/navigation";

export default function ProfileNavigation() {
  const pathname = usePathname();
  return (
    <section className={css.section}>
      <h1>My profile</h1>
      <div className={css.wrapper}>
        <Link
          href="/profile/own"
          className={`${css.link} ${pathname.startsWith("/profile/own") ? css.active : ""}`}
        >
          My Recipes
        </Link>
        <Link
          href="/profile/favorites"
          className={`${css.link} ${pathname.startsWith("/profile/favorites") ? css.active : ""}`}
        >
          Saved Recipes
        </Link>
      </div>
    </section>
  );
}
