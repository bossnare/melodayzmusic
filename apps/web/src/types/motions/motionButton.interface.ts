import { type ComponentProps, type ReactNode } from "react";
import { type Button } from "@/components/ui/button";

type ButtonProps = ComponentProps<typeof Button>;

interface MotionButtonProps extends ButtonProps {
  className?: string;
  children: ReactNode;
}

export type { MotionButtonProps };
