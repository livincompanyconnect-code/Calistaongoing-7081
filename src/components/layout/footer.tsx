import { Link } from 'react-router-dom';
import { websiteConfig } from '../../../website.config';

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo.png" alt={websiteConfig.site.name} className="h-8 w-auto" />
              <span className="text-lg font-semibold text-foreground">
                {websiteConfig.site.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {websiteConfig.site.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                {websiteConfig.site.contact.email}
              </li>
              <li className="text-sm text-muted-foreground">
                {websiteConfig.site.contact.company}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} {websiteConfig.site.contact.company}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
