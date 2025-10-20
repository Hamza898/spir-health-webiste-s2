import { Zap, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';
import { SafeImage } from '@/components/ui/safe-image';
export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerLinks = {
    product: [{
      label: 'Features',
      href: '#features'
    }, {
      label: 'How It Works',
      href: '#how-it-works'
    }, {
      label: 'Pricing',
      href: '#pricing'
    }, {
      label: 'Roadmap',
      href: '#roadmap'
    }],
    community: [{
      label: 'Athletes',
      href: '#community'
    }, {
      label: 'Leaderboard',
      href: '#leaderboard'
    }, {
      label: 'Challenges',
      href: '#challenges'
    }, {
      label: 'Blog',
      href: '#blog'
    }],
    support: [{
      label: 'Help Center',
      href: '#help'
    }, {
      label: 'Contact Us',
      href: '#contact'
    }, {
      label: 'API Docs',
      href: '#api'
    }, {
      label: 'Status',
      href: '#status'
    }],
    legal: [{
      label: 'Privacy Policy',
      href: '#privacy'
    }, {
      label: 'Terms of Service',
      href: '#terms'
    }, {
      label: 'Cookie Policy',
      href: '#cookies'
    }, {
      label: 'GDPR',
      href: '#gdpr'
    }]
  };
  const socialLinks = [{
    icon: Twitter,
    href: '#twitter',
    label: 'Twitter'
  }, {
    icon: Instagram,
    href: '#instagram',
    label: 'Instagram'
  }, {
    icon: Youtube,
    href: '#youtube',
    label: 'YouTube'
  }, {
    icon: Linkedin,
    href: '#linkedin',
    label: 'LinkedIn'
  }];
  return <footer className="relative bg-charcoal border-t border-electric-blue/20">
      <div className="absolute inset-0 bg-electric-blue/5" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <SafeImage
                src="/lovable-uploads/21fb771b-0934-45d4-b2a1-1bc1ea36e197.png"
                alt="SPiR Logo"
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
            
            <p className="text-muted-foreground mb-6 max-w-md">
              Your Coach + Game Master in One. Transform every training hour into elite performance through gamified excellence.
            </p>

            <div className="flex space-x-4">
              {socialLinks.map(social => {
              const Icon = social.icon;
              return <a key={social.label} href={social.href} className="w-10 h-10 rounded-lg bg-secondary/50 border border-electric-blue/20 flex items-center justify-center text-muted-foreground hover:text-electric-blue hover:border-electric-blue/40 transition-all duration-200 hover:glow-blue" aria-label={social.label}>
                    <Icon className="w-5 h-5" />
                  </a>;
            })}
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map(link => <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-electric-blue transition-colors duration-200">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Community</h3>
            <ul className="space-y-2">
              {footerLinks.community.map(link => <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-electric-blue transition-colors duration-200">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map(link => <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-electric-blue transition-colors duration-200">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map(link => <li key={link.label}>
                  <a href={link.href} className="text-muted-foreground hover:text-electric-blue transition-colors duration-200">
                    {link.label}
                  </a>
                </li>)}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-card/30 backdrop-blur-sm border border-electric-blue/20 rounded-xl p-4 sm:p-6 mb-8">
          <div className="flex flex-col space-y-4">
            <div className="text-center md:text-left">
              <h3 className="font-bold text-gradient mb-2">Stay in the Flow</h3>
              <p className="text-muted-foreground text-sm">Get the latest training insights and elite performance tips.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-3 py-2.5 bg-background border border-electric-blue/20 rounded-lg focus:outline-none focus:border-electric-blue/40 text-foreground text-sm min-w-0" 
              />
              <button className="btn-hero px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-electric-blue/20 pt-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-muted-foreground text-sm">
            © {currentYear} SPiR Health. All rights reserved. Built with ⚡ for elite athletes.
          </div>
          
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              <span className="text-muted-foreground">All systems operational</span>
            </div>
            <span className="text-muted-foreground">•</span>
            <span className="text-electric-blue">v2.1.0</span>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-electric-blue" />
    </footer>;
};