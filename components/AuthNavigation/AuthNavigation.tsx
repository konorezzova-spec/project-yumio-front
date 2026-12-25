"use client";

import css from "./AuthNavigation.module.css";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import Image from "next/image";
import logoutIcon from "/public/logout.svg";
import Link from "next/link";
import { useState } from "react";
import LogoutMessage from "../LogoutMessage/LogoutMessage";

interface AuthNavigationProps {
  onClick: () => void;
}

export default function AuthNavigation({ onClick }: AuthNavigationProps) {
  // Отримуємо поточну сесію та юзера
  const { isAuthenticated, user } = useAuthStore();
  const [openModal, setOpenModal] = useState(false);

  const pathname = usePathname();
  const closeModal = () => setOpenModal(false);

  return (
    <>
      {isAuthenticated ? (
        <>
          <li className={css.navItem}>
            <Link
              href="/profile/own"
              prefetch={false}
              className={`${css.navLink} ${pathname.startsWith("/profile") ? css.active : ""}`}
              onClick={onClick}
            >
              My Profile
            </Link>
          </li>
          <li>
            <Link
              className={`${css.btn} ${css.laptopBtn}`}
              href="/add-recipe"
              prefetch={false}
              onClick={onClick}
            >
              add Recipe
            </Link>
          </li>
          <li className={css.privatInfo}>
            <div className={css.avatar}>
              {user?.avatar ? (
                <Image
                  className={css.avatarImg}
                  src={user?.avatar}
                  alt="user avatar"
                  fill
                />
              ) : (
                <p>{user?.name.slice(0, 1).toUpperCase()}</p>
              )}
            </div>
            <p className={css.userName}>{user?.name}</p>
            <div className={css.strip}></div>
            <button
              type="button"
              onClick={() => setOpenModal(true)}
              className={css.logout}
            >
              <Image alt="login out" src={logoutIcon} width={24} height={24} />
            </button>
          </li>
          <li>
            <Link
              className={`${css.btn} ${css.mobBtn}`}
              href="/add-recipe"
              prefetch={false}
              onClick={onClick}
            >
              Add Recipe
            </Link>
          </li>
        </>
      ) : (
        <>
          <li>
            <Link
              className={`${css.navLink} ${pathname === "/login" ? css.active : ""}`}
              href="/login"
              prefetch={false}
              onClick={onClick}
            >
              Log in
            </Link>
          </li>
          <li>
            <Link
              className={css.btn}
              href="/register"
              prefetch={false}
              onClick={onClick}
            >
              Register
            </Link>
          </li>
        </>
      )}
      {openModal && <LogoutMessage onClose={closeModal} />}
    </>
  );
}
