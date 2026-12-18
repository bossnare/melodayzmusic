'use client';

import { useSong } from '@/api/song.api';
import { useUser } from '@/api/user.api';
import { AUTH_BYPASS } from '@/lib/auth/bypass';
import AuthGuard from '@/components/auth/AuthGuard';
import { OtpOverlay } from '@/components/auth/OtpOverlay';
import { MotionButtonLeft } from '@/components/motions/motionButton';
import { NavBar } from '@/components/navigation/Navbar';
import { NavBottom } from '@/components/navigation/NavBottom';
import { Sidebar } from '@/components/navigation/Sidebar';
import {
  MemoPlayer,
  OverlayPlayer,
} from '@/components/songs/ui/overlay-player';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';
import { usePlayer } from '@/context/playerContext';
import { useSearch } from '@/context/searchContext';
import { HumWaves } from '@/components/hum/HumWaves';
import { useMap } from '@/hooks/use-map';
import { fetcher } from '@/lib/fetcher';
import { cn } from '@/lib/utils';
import { waitVibrate } from '@/utils/vibration';
import { AlignLeft } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import RefreshWrapper from './pull-to-refresh';
import SmoothScrollLayout from './SmoothScrollLayout';
const MiniPlayer = dynamic(() => import('@/components/songs/ui/MiniPlayer'), {
  ssr: false,
});
const MiniPlayerMobile = dynamic(
  () => import('@/components/songs/ui/MiniPlayerMobile'),
  { ssr: false }
);

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // global data cache
  const { refetch: refreshSong } = useSong();
  const { refetch: refreshMe } = useUser();
  // local state
  const [open, setOpen] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [email, setEmail] = useState('');
  // global state
  const { show } = usePlayer();
  const { isOpenSearch } = useSearch();
  // path location
  const { isAtHome, isAtProfil } = useMap();

  const handleRefresh = () => {
    if (isAtHome) refreshSong();
    if (isAtProfil) refreshMe();
    else return;
  };

  useEffect(() => {
    if (AUTH_BYPASS) return;
    const handleCheckAccount = async () => {
      try {
        const data = await fetcher('/auth/me/verify');
        setIsVerified(Boolean(data.verified));
        setEmail(data.email);
      } catch (e) {
        console.error(e);
      }
    };

    handleCheckAccount();
  }, []);

  useEffect(() => {
    if (AUTH_BYPASS) return;
    const ignored = sessionStorage.getItem('ignore_otp') === 'true';
    if (ignored) {
      setOpen(false);
    } else {
      if (!isVerified) {
        setOpen(true);
      }
    }
  }, [isVerified]);

  return (
    <AuthGuard>
      <div className="flex justify-center">
        <Sheet>
          {/* real wrapper */}
          <div className="relative isolate flex-1 overflow-hidden transition-all duration-200 ease-in-out h-dvh lg:ml-64 will-change-transform">
            <HumWaves className="top-1/3 h-56" />
            <header className="sticky inset-x-0 top-0 z-5 bg-background/80 backdrop-blur-xl">
              <div className="w-full px-2 py-2 border-b sm:px-4 border-border lg:border-0">
                <NavBar />
              </div>
              <nav className="left-0 flex w-full px-2 py-1 sm:px-4 lg:hidden">
                {isAtHome && (
                  <SheetTrigger asChild>
                    <MotionButtonLeft
                      onClick={() => {
                        waitVibrate();
                      }}
                      className="p-1 hover:bg-transparent! hover:text-muted-foreground"
                      type="button"
                    >
                      <AlignLeft className="stroke-current size-8 stroke-[2.2]" />
                    </MotionButtonLeft>
                  </SheetTrigger>
                )}
              </nav>
            </header>
            {/* Main Layout */}
            <RefreshWrapper onRefresh={async () => handleRefresh()}>
              <SmoothScrollLayout>
                {/* Main content */}
                <main
                  className={cn(
                    !isAtProfil && 'pt-10',
                    'px-4 pb-120 sm:px-6'
                  )}
                >
                  {children}
                </main>
              </SmoothScrollLayout>
            </RefreshWrapper>
          </div>

          {/* SheetContent */}
          <Sidebar />
        </Sheet>

        {/* NavBottom -- Player and Navigation on mobile */}
        <OverlayPlayer open={show}>
          <MemoPlayer />
        </OverlayPlayer>

        {isOpenSearch ? null : <MiniPlayerMobile />}
        <nav
          className="fixed inset-x-0 bottom-0 z-10 h-16 border-t border-border bg-nav/75 px-2 backdrop-blur-2xl lg:h-25 lg:px-4"
        >
          {isOpenSearch ? null : <NavBottom />}
          <MiniPlayer />
        </nav>

        <OtpOverlay email={email} open={open} setOpen={setOpen} />
      </div>
    </AuthGuard>
  );
}
