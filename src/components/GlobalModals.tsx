'use client';

import dynamic from 'next/dynamic';
import { useUI } from '@/context/UIContext';

const ChatDrawer = dynamic(() =>
  import('./ChatDrawer').then(mod => ({ default: mod.ChatDrawer })),
  { ssr: false }
);

const NotificationModal = dynamic(() =>
  import('./NotificationModal').then(mod => ({ default: mod.NotificationModal })),
  { ssr: false }
);

const ProfileDrawer = dynamic(() =>
  import('./ProfileDrawer').then(mod => ({ default: mod.ProfileDrawer })),
  { ssr: false }
);

const PostModal = dynamic(() =>
  import('./PostModal').then(mod => ({ default: mod.PostModal })),
  { ssr: false }
);

const AuthModal = dynamic(() =>
  import('./AuthModal').then(mod => ({ default: mod.AuthModal })),
  { ssr: false }
);

const PassportModal = dynamic(() =>
  import('./PassportModal').then(mod => ({ default: mod.PassportModal })),
  { ssr: false }
);

export function GlobalModals() {
  const {
    isChatOpen, setIsChatOpen,
    isNotifOpen, setIsNotifOpen,
    isProfileOpen, setIsProfileOpen,
    isPostOpen, setIsPostOpen,
    isPassportOpen, setIsPassportOpen,
  } = useUI();

  return (
    <>
      {isChatOpen && <ChatDrawer isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />}
      {isNotifOpen && <NotificationModal isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />}
      {isProfileOpen && <ProfileDrawer isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />}
      {isPostOpen && <PostModal isOpen={isPostOpen} onClose={() => setIsPostOpen(false)} />}
      {isPassportOpen && <PassportModal isOpen={isPassportOpen} onClose={() => setIsPassportOpen(false)} />}
      <AuthModal />
    </>
  );
}
