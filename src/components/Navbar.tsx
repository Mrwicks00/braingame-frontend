"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useConnect } from "@stacks/connect-react";
import { userSession } from '@/config';
import { Button } from './ui/Button';
import styles from './Navbar.module.css';
import { Wallet, LogOut, PlusCircle } from 'lucide-react';

export function Navbar() {
  const { doOpenAuth } = useConnect();
  const [mounted, setMounted] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    if (userSession.isUserSignedIn()) {
      setIsSignedIn(true);
      setAddress(userSession.loadUserData().profile.stxAddress.testnet); // Using testnet address for dev
    } else if (userSession.isSignInPending()) {
      userSession.handlePendingSignIn().then((userData) => {
        setIsSignedIn(true);
        setAddress(userData.profile.stxAddress.testnet);
      });
    }
  }, []);

  const handleConnect = () => {
    doOpenAuth();
  };

  const handleDisconnect = () => {
    userSession.signUserOut("/");
    setIsSignedIn(false);
    setAddress(null);
  };

  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (!mounted) return null;

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        BrainGame
      </Link>
      
      <div className={styles.actions}>
        {isSignedIn ? (
          <>
            <Link href="/create">
              <Button variant="ghost" size="sm">
                <PlusCircle size={18} style={{ marginRight: '0.5rem' }} />
                Create Quiz
              </Button>
            </Link>
            
            <span className={styles.address}>
              {address ? truncateAddress(address) : ''}
            </span>
            
            <Button variant="secondary" size="sm" onClick={handleDisconnect}>
              <LogOut size={16} />
            </Button>
          </>
        ) : (
          <Button onClick={handleConnect}>
            <Wallet size={18} style={{ marginRight: '0.5rem' }} />
            Connect Wallet
          </Button>
        )}
      </div>
    </nav>
  );
}
