// src/components/Navbar.tsx
import { getTranslations, getLocale } from "next-intl/server";

import NavClient from "./Nav-client";

export default async function Navbar() {
  const  locale  = await getLocale();

  const t = await getTranslations({ locale, namespace: 'NavBar' });


  return (
    <div className="fixed inset-x-0 top-0 z-70 lg:z-50">
      <NavClient 
      translations={{
        domains: t("Domains"),
        testimony: t("Testimony"),
        contact: t("Contact"),
        company: t("Company"),
        vip: ("vip"),

      }}/>
    </div>
  );
}
