import Link from 'next/link';
import type { ReactNode } from 'react';
import { cloneElement, isValidElement, useMemo, useState } from 'react';

type INavbarProps = {
  logo: ReactNode;
  children: ReactNode;
};

const NavbarTwoColumns = (props: INavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Separate CTA items (e.g., WhatsApp, Instagram) from regular nav links on desktop
  const { navLinks, ctaLinks } = useMemo(() => {
    const regular: ReactNode[] = [];
    const ctas: ReactNode[] = [];

    const pushChild = (child: ReactNode) => {
      if (isValidElement(child)) {
        const className: string | undefined = (child as any).props?.className;
        const isCta = typeof className === 'string' && (className.includes('navbar-whatsapp') || className.includes('navbar-instagram'));
        (isCta ? ctas : regular).push(child);
        return;
      }
      regular.push(child);
    };

    if (Array.isArray(props.children)) {
      props.children.forEach(pushChild);
    } else if (props.children) {
      pushChild(props.children);
    }

    return { navLinks: regular, ctaLinks: ctas };
  }, [props.children]);

  const renderChildrenWithCloseMenu = (children: ReactNode) => {
    if (Array.isArray(children)) {
      return children.map((child, index) => {
        if (isValidElement(child)) {
          return cloneElement(child as React.ReactElement<any>, {
            key: index,
            onClick: (e: React.MouseEvent) => {
              // Chama o onClick original se existir
              if ((child as React.ReactElement<any>).props.onClick) {
                (child as React.ReactElement<any>).props.onClick(e);
              }
              // Fecha o menu mobile
              closeMenu();
            }
          });
        }
        return child;
      });
    }
    
    if (isValidElement(children)) {
      return cloneElement(children as React.ReactElement<any>, {
        onClick: (e: React.MouseEvent) => {
          // Chama o onClick original se existir
          if ((children as React.ReactElement<any>).props.onClick) {
            (children as React.ReactElement<any>).props.onClick(e);
          }
          // Fecha o menu mobile
          closeMenu();
        }
      });
    }
    
    return children;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 sm:py-2 py-4 transition-all duration-300 bg-white border-b border-gray-200 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-22">
          {/* Left: Logo */}
          <div className="flex items-center">
            <Link href="/" className="group flex items-center sm:gap-3 gap-2">
              <div className="duration-300 text-gray-900 hover:scale-105 transition-all">
                {props.logo}
              </div>
              <span className="sm:text-xl text-lg font-bold text-gray-900 font-heading">
                Vinícius Montagem
              </span>
            </Link>
          </div>

          {/* Right: Desktop Navigation + CTA */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Navigation Links - Clean Minimalist */}
            <ul className="flex items-center space-x-1">
              {navLinks}
            </ul>

            {/* CTA Links - Clean Style */}
            {ctaLinks && ctaLinks.length > 0 ? (
              <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                {ctaLinks}
              </div>
            ) : null}
          </div>

          {/* Mobile menu button - Clean Minimalist */}
          <div className="lg:hidden flex justify-end">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2.5 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 text-gray-900 hover:text-primary-500 hover:bg-gray-50"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Clean Minimalist */}
        <div
          className={`lg:hidden transition-all duration-200 ${
            isMenuOpen ? 'max-h-[32rem] opacity-100 pb-4' : 'max-h-0 opacity-0'
          } overflow-hidden`}
        >
          <div className="bg-gray-50 rounded-lg mt-3 border border-gray-200 p-4 shadow-lg">
            <ul className="flex flex-col space-y-6">
              {renderChildrenWithCloseMenu(props.children)}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export { NavbarTwoColumns };
