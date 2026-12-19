"use client";

import AuthGuardLanding from "@/components/auth/AuthGuardLanding";
import { Landing } from "@/features/landing";
import { useLoadingPath } from "@/hooks/useLoadingPath";

export default function Page() {
  const { isPending, handleClickTab } = useLoadingPath("/auth/login");

  return (
    <AuthGuardLanding>
      <Landing onStart={handleClickTab} isPending={isPending} />
    </AuthGuardLanding>
  );
}
