"use client";

import { useUser } from "@/api/user.api";
import { Skeleton } from "@/components/ui/skeleton";
import { useActivePath } from "@/hooks/useActivePath";
import { useLoadingPath } from "@/hooks/useLoadingPath";
import { cn } from "@/lib/utils";
import { Settings2 } from "lucide-react";
import { MotionButton } from "../motions/motionButton";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";
import { Tabs } from "./Tab";
import { navLabels } from "./labels/navigation.link";
import { getInitials } from "@/utils/get-name.strings";

const SidebarContentDesktop = () => {
  const href = "/dashboard/profile";
  const { data: user, isPending: isFetchingMe } = useUser();
  const isActive = useActivePath(href);
  const { isPending, handleClickTab } = useLoadingPath(href);

  return (
    <>
      <figure className="flex w-full gap-2 mt-4 mb-3">
        <figcaption
          onClick={handleClickTab}
          className="flex w-[85%] cursor-pointer gap-3 rounded-xl p-1.5 transition-colors grow active:bg-foreground/10 lg:hover:bg-foreground/5"
        >
          <div className="relative">
            <Avatar
              className={cn(
                isActive ? "ring-primary" : "ring-muted",
                "size-10 border border-current/50 ring-2 -ring-offset-4",
              )}
            >
              <AvatarImage
                className="object-cover"
                alt="fallback"
                src="/img/profil/pp_fallback.png"
              />
              <AvatarFallback>
                {getInitials(user?.pseudo) || "U"}
              </AvatarFallback>
            </Avatar>
            {isPending && (
              <div className="absolute -translate-x-1/2 -translate-y-1/2 border-4 rounded-full left-1/2 top-1/2 size-12 border-primary/50 animate-spin border-t-transparent"></div>
            )}
          </div>
          <div className="flex flex-col w-full">
            {isFetchingMe ? (
              <>
                <Skeleton className="h-5 rounded-sm w-8/9 bg-foreground/30" />
                <Skeleton className="w-4/5 h-3 mt-1 rounded-sm bg-foreground/30" />
              </>
            ) : (
              <>
                <span className="text-base font-semibold capitalize truncate line-clamp-1">
                  {user?.pseudo || "Utilisateur(e)"}
                </span>
                <span className="text-xs text-muted-foreground">
                  @{user?.username || "utilisateur"}
                </span>
              </>
            )}
          </div>
        </figcaption>
        <MotionButton className="ml-auto">
          <Settings2 className="cursor-pointer size-auto hover:opacity-60" />
        </MotionButton>
      </figure>
      <Separator />
      <ul className="mt-4 flex w-full flex-col gap-1">
        {navLabels.map((tab) => (
          <li key={tab.id}>
            {tab.label === "Moi" || tab.label === "create" ? null : (
              <Tabs href={tab.href} Icon={tab.icon} label={tab.label} />
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

export { SidebarContentDesktop };
