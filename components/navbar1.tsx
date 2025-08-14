'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { appConfig } from '@/lib/appConfig';

interface MenuItem {
  title: string;
  url: string;
}

const menuItems: MenuItem[] = [
  { title: 'Films', url: '/films' },
  { title: 'People', url: '/people' },
  { title: 'Planets', url: '/planets' },
  { title: 'Species', url: '/species' },
  { title: 'Starships', url: '/starships' },
  { title: 'Vehicles', url: '/vehicles' },
];

const Navbar1 = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold text-foreground">
              {appConfig.title}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.title}
                href={item.url}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.title}
              </Link>
            ))}
            <Link href="/chat">
              <Button variant="outline" size="sm">
                Chat
              </Button>
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMobileMenu}
              className="p-2"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background border-t border-border">
              {menuItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.url}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-200 font-medium"
                >
                  {item.title}
                </Link>
              ))}
              <Link
                href="/chat"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2"
              >
                <Button variant="outline" size="sm" className="w-full">
                  Chat
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export { Navbar1 };
