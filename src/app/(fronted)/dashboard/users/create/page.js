"use client";
import MainTheme from "@/app/(fronted)/component/Theme/Main/MainTheme";
import authManager from "@/app/(fronted)/util/cookie/auth";
import MaintainPage from "@/app/(fronted)/component/MaintainPage/Maintain";

export default function UsersCreate() {
  const user = authManager.getUser();

  const body = () => {
    // user is accessible here because of closure
    return (
      <div>
        <MaintainPage />
      </div>
    );
  };

  return <MainTheme page={body} />;
}
