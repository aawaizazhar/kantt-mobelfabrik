'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown } from 'lucide-react';
import { useStore } from '@/lib/store';
import { PRODUCT_LIST } from '@/lib/data';

export function Header() {
  const { cartQty, setDrawerOpen, wishlistCount, setWishlistOpen, isMenuOpen, setMenuOpen } = useStore();
  const pathname = usePathname();
  const [openMenuState, setOpenMenuState] = useState<{
    menu: 'catalogue' | 'craft';
    path: string;
  } | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const openMenu = openMenuState?.path === pathname ? openMenuState.menu : null;
  const setOpenMenu = (menu: 'catalogue' | 'craft' | null) => {
    setOpenMenuState(menu ? { menu, path: pathname } : null);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenuState(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenuState(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isCatalogueActive = pathname === '/catalogue' || pathname.startsWith('/pieces');
  const isCraftActive = pathname === '/craft';
  const isProjectsActive = pathname === '/projects' || pathname.startsWith('/projects/');
  const isAboutActive = pathname === '/about';
  const isContactActive = pathname === '/contact';

  return (
    <>
      <header className="site-head">
        <Link className="wordmark whitespace-nowrap shrink-0" href="/">
          KANT<span className="sq" aria-hidden="true"></span>
        </Link>

        <nav className="main-nav" aria-label="Primary" ref={navRef}>
          <div
            className={`nav-drop ${openMenu === 'catalogue' ? 'open' : ''}`}
            onMouseEnter={() => setOpenMenu('catalogue')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="nav-trigger-wrap">
              <Link
                href="/catalogue"
                className={`nav-link whitespace-nowrap shrink-0 ${isCatalogueActive ? 'is-active' : ''}`}
                aria-current={isCatalogueActive ? 'page' : undefined}
              >
                Catalogue
              </Link>
              <button
                type="button"
                className="nav-chev"
                aria-label="Toggle Catalogue submenu"
                aria-expanded={openMenu === 'catalogue'}
                onClick={() => setOpenMenu(openMenu === 'catalogue' ? null : 'catalogue')}
              >
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="drop-panel" role="menu" aria-label="Catalogue pages">
              <Link href="/catalogue" className="drop-all" role="menuitem" onClick={() => setOpenMenu(null)}>
                <span>All six seasonal pieces</span>
                <span className="mono">Index →</span>
              </Link>
              <div className="drop-list">
                {PRODUCT_LIST.map(piece => (
                  <Link
                    key={piece.id}
                    href={`/pieces/${piece.slug}`}
                    className={`drop-item ${pathname === `/pieces/${piece.slug}` ? 'is-active' : ''}`}
                    role="menuitem"
                    onClick={() => setOpenMenu(null)}
                  >
                    <span className="mono">{piece.no}</span>
                    <span>{piece.name}</span>
                    <span className="mono">€ {piece.price.toLocaleString('en-US')}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div
            className={`nav-drop ${openMenu === 'craft' ? 'open' : ''}`}
            onMouseEnter={() => setOpenMenu('craft')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <div className="nav-trigger-wrap">
              <Link
                href="/craft"
                className={`nav-link whitespace-nowrap shrink-0 ${isCraftActive ? 'is-active' : ''}`}
                aria-current={isCraftActive ? 'page' : undefined}
              >
                Craft
              </Link>
              <button
                type="button"
                className="nav-chev"
                aria-label="Toggle Craft submenu"
                aria-expanded={openMenu === 'craft'}
                onClick={() => setOpenMenu(openMenu === 'craft' ? null : 'craft')}
              >
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="drop-panel drop-panel-sm" role="menu" aria-label="Craft pages">
              <Link href="/craft" className="drop-item" role="menuitem" onClick={() => setOpenMenu(null)}>
                <span className="mono">01</span>
                <span>Materials &amp; Provenance</span>
              </Link>
              <Link href="/craft#process" className="drop-item" role="menuitem" onClick={() => setOpenMenu(null)}>
                <span className="mono">02</span>
                <span>Workshop Process</span>
              </Link>
              <Link href="/about" className="drop-item" role="menuitem" onClick={() => setOpenMenu(null)}>
                <span className="mono">03</span>
                <span>1987 Workshop Story</span>
              </Link>
            </div>
          </div>

          <Link
            href="/projects"
            className={`nav-link whitespace-nowrap shrink-0 ${isProjectsActive ? 'is-active' : ''}`}
            aria-current={isProjectsActive ? 'page' : undefined}
          >
            Projects
          </Link>

          <Link
            href="/about"
            className={`nav-link whitespace-nowrap shrink-0 ${isAboutActive ? 'is-active' : ''}`}
            aria-current={isAboutActive ? 'page' : undefined}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={`nav-link whitespace-nowrap shrink-0 ${isContactActive ? 'is-active' : ''}`}
            aria-current={isContactActive ? 'page' : undefined}
          >
            Contact
          </Link>
        </nav>

        <div className="head-right shrink-0">
          <button
            type="button"
            id="savedBtn"
            className="whitespace-nowrap shrink-0 tabular-nums"
            aria-label={`Open saved pieces, ${wishlistCount} items`}
            onClick={() => setWishlistOpen(true)}
          >
            Saved <b>({wishlistCount})</b>
          </button>
          <button
            type="button"
            id="cartBtn"
            className="whitespace-nowrap shrink-0 tabular-nums"
            aria-label={`Open order slip, ${cartQty} items`}
            onClick={() => setDrawerOpen(true)}
          >
            Order slip <b>({cartQty})</b>
          </button>
          <button
            type="button"
            className="burger"
            id="burger"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mnav"
            onClick={() => setMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className="mnav" id="mnav" aria-hidden={!isMenuOpen}>
        <nav aria-label="Mobile navigation">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <span className="mono">00</span> Cover &amp; Overview
          </Link>
          <Link href="/catalogue" onClick={() => setMenuOpen(false)}>
            <span className="mono">01</span> Catalogue Index
          </Link>
          <Link href="/pieces/nord" onClick={() => setMenuOpen(false)}>
            <span className="mono">02</span> Item 002 · Nord Chair
          </Link>
          <Link href="/craft" onClick={() => setMenuOpen(false)}>
            <span className="mono">03</span> Craft &amp; Materials
          </Link>
          <Link href="/projects" onClick={() => setMenuOpen(false)}>
            <span className="mono">04</span> Projects &amp; Case Studies
          </Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>
            <span className="mono">05</span> About the Workshop
          </Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)}>
            <span className="mono">06</span> Order Desk &amp; Contact
          </Link>
          <button
            type="button"
            className="mnav-action"
            onClick={() => setWishlistOpen(true)}
          >
            <span className="mono">07</span> Saved Pieces ({wishlistCount})
          </button>
        </nav>
      </div>
    </>
  );
}
