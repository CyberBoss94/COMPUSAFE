import { Link, useLocation } from "wouter";
import { Shield, Menu, X, BookOpen, Lock, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";

export default function Header() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: BookOpen, description: "Overview and progress" },
    { href: "/symmetric", label: "Symmetric Lab", icon: Lock, description: "Single-key encryption" },
    { href: "/asymmetric", label: "Asymmetric Lab", icon: Key, description: "Public-private keys" },
  ];

  const isActiveRoute = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
      {/* Skip to content for screen readers */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-edu-blue text-white px-4 py-2 rounded-md z-[9999]"
      >
        Skip to main content
      </a>
      
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo and brand */}
          <Link href="/" data-testid="link-home" className="interactive">
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="relative">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-edu-blue to-edu-purple rounded-xl flex items-center justify-center shadow-lg">
                  <Shield className="text-white" size={24} />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-edu-green rounded-full animate-pulse"></div>
              </div>
              <div className="min-w-0">
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white tracking-heading">
                  CompuSafe
                </h1>
                <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 font-reading hidden sm:block">
                  Interactive Cybersecurity Labs
                </p>
              </div>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" role="navigation" aria-label="Main navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = isActiveRoute(item.href);
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-testid={`link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="interactive group"
                >
                  <div className={`
                    flex items-center space-x-2 px-3 md:px-4 py-2 md:py-3 rounded-lg transition-all duration-200
                    ${isActive 
                      ? "bg-edu-blue text-white shadow-md" 
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }
                  `}>
                    <Icon size={18} className={`${isActive ? "text-white" : "text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-200"}`} />
                    <span className="font-medium font-primary text-sm md:text-base whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Navigation */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  data-testid="button-mobile-menu"
                  aria-label="Open navigation menu"
                  className="interactive p-2"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 sm:w-96">
                <SheetHeader className="text-left">
                  <SheetTitle className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-edu-blue to-edu-purple rounded-lg flex items-center justify-center">
                      <Shield className="text-white" size={16} />
                    </div>
                    <span>CompuSafe Navigation</span>
                  </SheetTitle>
                </SheetHeader>
                
                <nav className="mt-8" role="navigation" aria-label="Mobile navigation">
                  <div className="space-y-2">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = isActiveRoute(item.href);
                      
                      return (
                        <SheetClose asChild key={item.href}>
                          <Link
                            href={item.href}
                            data-testid={`mobile-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                            className="interactive block"
                          >
                            <div className={`
                              flex items-center space-x-4 p-4 rounded-xl transition-all duration-200
                              ${isActive 
                                ? "bg-edu-blue text-white shadow-md" 
                                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                              }
                            `}>
                              <Icon size={20} className={isActive ? "text-white" : "text-gray-500"} />
                              <div className="flex-1 min-w-0">
                                <div className="font-medium font-primary">
                                  {item.label}
                                </div>
                                <div className={`text-sm font-reading ${isActive ? "text-blue-100" : "text-gray-500 dark:text-gray-400"}`}>
                                  {item.description}
                                </div>
                              </div>
                            </div>
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </div>
                </nav>
                
                {/* Additional mobile menu content */}
                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-sm text-gray-600 dark:text-gray-400 font-reading">
                    <p>Learn cybersecurity through interactive simulations</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
