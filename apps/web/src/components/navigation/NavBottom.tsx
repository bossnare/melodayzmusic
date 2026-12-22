"use client";

import { MotionButton } from "../motions/motionButton";
import { navLabels } from "./labels/navigation.link";
import { Tabs } from "./Tab";
import { DrawerTrigger, Drawer } from "@/components/ui/drawer";
import { PlayerDrawer } from "@/components/songs/ui/player-drawer";

export const NavBottom = () => {
  return (
    <ul className="flex h-full items-center justify-around gap-1 py-1.5 lg:hidden">
      <Drawer>
        {navLabels.map((tab) => (
          <li
            key={tab.id}
            className="flex w-1/5 shrink-0 items-center justify-center"
          >
            {tab.label === "create" ? (
              <DrawerTrigger asChild>
                <MotionButton
                  data-ripple
                  aria-label="Créer"
                  className="grid size-11 place-items-center rounded-full bg-foreground text-background *:size-6! *:stroke-current"
                >
                  <tab.icon weight="bold" />
                </MotionButton>
              </DrawerTrigger>
            ) : (
              <Tabs
                href={tab.href as string}
                Icon={tab.icon}
                label={tab.label}
              />
            )}
          </li>
        ))}
        {/* content for this drawer */}
        <PlayerDrawer className="bg-linear-to-b from-80% from-background to-muted" />
      </Drawer>
    </ul>
  );
};
