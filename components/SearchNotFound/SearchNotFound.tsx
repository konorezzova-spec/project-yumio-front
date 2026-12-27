"use client";

import Link from "next/link";
import Container from "../Container/Container";
import css from "./SearchNotFound.module.css";
import { usePathname } from "next/navigation";

export default function SearchNotFound() {
  const pathName = usePathname();
  const href = pathName.startsWith("/profile")
    ? pathName
    : "/recipes/filter/all";
  return (
    <Container className={css.no_recipes}>
      <h3>We&#39;re sorry! We were not able to find a match.</h3>
      <Link href={href} className={css.link}>
        Reset serach and filters
      </Link>
    </Container>
  );
}
