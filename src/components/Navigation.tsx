import { Link, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/ui/theme-provider";

const Navigation = () => {
  const location = useLocation();
  const { theme, setTheme } = useTheme();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="text-2xl">🧘</div>
            <span className="text-xl font-semibold bg-gradient-zen bg-clip-text text-transparent group-hover:scale-105 transition-transform">
              Remote Zen
            </span>
          </Link>

          <div className="flex items-center space-x-1">
            <Link to="/">
              <Button 
                variant={isActive('/') ? 'default' : 'ghost'} 
                className="rounded-full"
              >
                Accueil
              </Button>
            </Link>
            <Link to="/outils">
              <Button 
                variant={isActive('/outils') ? 'default' : 'ghost'} 
                className="rounded-full"
              >
                Outils
              </Button>
            </Link>
            <Link to="/communaute">
              <Button 
                variant={isActive('/communaute') ? 'default' : 'ghost'} 
                className="rounded-full"
              >
                Communauté
              </Button>
            </Link>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="rounded-full ml-2"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;