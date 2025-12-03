'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SplashScreen from '@/components/SplashScreen';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const router = useRouter();

  const handleSplashComplete = () => {
    setShowSplash(false);
    router.push('/dashboard');
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
    </>
  );
}
