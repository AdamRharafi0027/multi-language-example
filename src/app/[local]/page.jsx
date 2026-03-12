import { useTranslations } from "next-intl";
import React from "react";

const HomePage = () => {
  const t = useTranslations("HomePage");
  return (
    <>
      <div className="flex justify-center items-center w-full h-100  text-3xl flex-col">
        <h1>{t("title")}</h1>
        <p>{t("description")}</p>
      </div>
    </>
  );
};

export default HomePage;
