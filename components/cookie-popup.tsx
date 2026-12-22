"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "./language-provider";

export function CookiePopup() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let accepted = false;
    try {
      accepted = Boolean(localStorage.getItem("cookiesAccepted"));
    } catch {
      // Storage blocked: show the notice anyway.
    }
    if (accepted) return;
    const timer = setTimeout(() => {
      setVisible(true);
      setTimeout(() => setShown(true), 100);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  function accept() {
    try {
      localStorage.setItem("cookiesAccepted", "true");
    } catch {
      // Ignore.
    }
    setShown(false);
    setTimeout(() => setVisible(false), 300);
  }

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 flex items-center justify-between bg-white text-black shadow-md transition-opacity duration-1000 ${
        shown ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="ml-3 flex items-center">
        <Image src="/cookie.png" alt={t("cookie.alt")} width={50} height={50} />
        <p className="text-sm text-tertiary-800">
          {t("cookie.message")} <span className="text-tertiary-300">{t("cookie.privacyPolicy")}</span>.
        </p>
      </div>
      <button
        type="button"
        onClick={accept}
        className="ml-2 mr-5 shrink-0 rounded-md bg-tertiary-800 px-3 py-1.5 text-sm font-bold text-white hover:bg-tertiary-300"
      >
        {t("cookie.accept")}
      </button>
    </div>
  );
}
