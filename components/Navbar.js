// components/Navbar.js
import Link from 'next/link';
import { useState } from 'react';
import styles from '../styles/Navbar.module.css';
import { signOut } from 'next-auth/react';

export default function Navbar() {
  const [active, setActive] = useState('');

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="/">Author: lbjnlr@gmail.com</Link>
      </div>
      <ul className={styles.navLinks}>
        <li>
          <Link href="/" passHref legacyBehavior>
            <a
              className={`${styles.navItem} ${active === 'home' ? styles.active : ''}`}
              onClick={() => setActive('home')}
            >
              Home
            </a>
          </Link>
        </li>
        <li>
          <Link href="/gen-image" passHref legacyBehavior>
            <a
              className={`${styles.navItem} ${active === 'gen-image' ? styles.active : ''}`}
              onClick={() => setActive('gen-image')}
            >
              AI generated image
            </a>
          </Link>
        </li>
        <li>
          <Link href="/" passHref legacyBehavior>
            <a
              className={`${styles.navItem} ${active === 'ask' ? styles.active : ''}`}
              onClick={() => setActive('ask')}
            >
              Seek Answers
            </a>
          </Link>
        </li>
        <li>
          <Link href="/login" passHref legacyBehavior>
            <a
              className={`${styles.navItem} ${active === 'login' ? styles.active : ''}`}
              onClick={() => setActive('login')}
            >
              Sign in
            </a>
          </Link>
        </li>
        <li>
          <Link href="/my-images" passHref legacyBehavior>
            <a
              className={`${styles.navItem} ${active === 'my-images' ? styles.active : ''}`}
              onClick={() => setActive('my-images')}
            >
              My gallery
            </a>
          </Link>
        </li>
        <li>
          <button
          onClick={() => signOut()}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
        >
          Sign out
        </button>
        </li>
      </ul>
    </nav>
  );
}