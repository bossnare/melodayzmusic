import { Loader } from "@/components/motions/Loader";
import { MotionTab } from "@/components/motions/motionButton";
import { useActivePath } from "@/hooks/useActivePath";
import { useLoadingPath } from "@/hooks/useLoadingPath";
import { cn } from "@/lib/utils";
import type { TabProps } from "@/types/navigation/tab.interface";

// Mobile: icon on a soft pill + tiny label (bottom bar). Desktop (lg): full-width sidebar row.
export const Tabs = ({ href, Icon, label }: TabProps) => {
  const isActive = useActivePath(href);
  const { isPending, handleClickTab } = useLoadingPath(href);

  return (
    <button
      data-ripple
      disabled={isPending}
      onClick={handleClickTab}
      translate="no"
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "select-none flex w-full flex-col items-center justify-center gap-1 rounded-2xl py-1 text-[11px] font-medium transition-colors",
        "lg:h-11 lg:flex-row lg:justify-start lg:gap-3 lg:rounded-xl lg:px-3 lg:py-0 lg:text-sm",
        isActive
          ? "text-foreground lg:bg-accent lg:text-accent-foreground lg:font-semibold"
          : "text-foreground/60 active:text-foreground lg:hover:bg-foreground/5 lg:hover:text-foreground",
      )}
    >
      <span
        className={cn(
          "grid h-8 w-14 place-items-center rounded-full transition-colors duration-300 lg:h-auto lg:w-auto lg:bg-transparent",
          isActive ? "bg-accent text-accent-foreground" : "bg-transparent",
        )}
      >
        <MotionTab>
          {isPending && !isActive ? (
            <Loader className="border-foreground/90 size-[26px] lg:size-5" />
          ) : (
            <Icon
              className="size-[26px] lg:size-5"
              weight={isActive ? "fill" : "bold"}
            />
          )}
        </MotionTab>
      </span>
      <span>{label}</span>
    </button>
  );
};
