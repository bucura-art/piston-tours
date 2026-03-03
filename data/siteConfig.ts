export interface SiteConfig {
  siteName: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
  promoBanner: {
    enabled: boolean;
    text: string;
  };
}

export const siteConfig: SiteConfig = {
  siteName: "Piston Tours",
  description: "Your description here",
  email: "info@pistontours.com",
  phone: "+1234567890",
  address: "Your address here",
  socialLinks: {
    facebook: "",
    instagram: "",
    twitter: "",
    linkedin: "",
  },
  promoBanner: {
    enabled: true,
    text: "Welcome to Piston Tours!",
  },
};
