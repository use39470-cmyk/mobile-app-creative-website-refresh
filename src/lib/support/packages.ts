export type ServicePackage = { name: string; price: number; service?: string; billing?: string };
export const packages: Record<string, ServicePackage> = {
  "starter": {
    "name": "Basic Animation Package",
    "price": 499
  },
  "professional": {
    "name": "Professional Animation Package",
    "price": 999
  },
  "premium": {
    "name": "Premium 2D & 3D Animation Package",
    "price": 1999
  },
  "mobile-app-starter": {
    "name": "Basic App Package",
    "service": "Mobile App",
    "price": 1999
  },
  "mobile-app-professional": {
    "name": "Professional App Package",
    "service": "Mobile App",
    "price": 4999
  },
  "mobile-app-premium": {
    "name": "Premium App Package",
    "service": "Mobile App",
    "price": 6999
  },
  "3d-website-design-starter": {
    "name": "Basic Website Package",
    "service": "Website Design",
    "price": 499
  },
  "3d-website-design-professional": {
    "name": "Professional Website Package",
    "service": "Website Design",
    "price": 999
  },
  "3d-website-design-premium": {
    "name": "Premium Website Package",
    "service": "Website Design",
    "price": 1499
  },
  "video-production-starter": {
    "name": "Starter Video Package",
    "service": "Video Production",
    "price": 1500
  },
  "video-production-professional": {
    "name": "Professional Video Package",
    "service": "Video Production",
    "price": 4500
  },
  "video-production-premium": {
    "name": "Premium Campaign Package",
    "service": "Video Production",
    "price": 10000
  },
  "digital-marketing-starter": {
    "name": "Starter Marketing Package",
    "service": "Digital Marketing",
    "price": 1000,
    "billing": "month"
  },
  "digital-marketing-professional": {
    "name": "Growth Marketing Package",
    "service": "Digital Marketing",
    "price": 2500,
    "billing": "month"
  },
  "digital-marketing-premium": {
    "name": "Premium Marketing Package",
    "service": "Digital Marketing",
    "price": 5000,
    "billing": "month"
  },
  "paid-ads-starter": {
    "name": "Starter Ads Package",
    "service": "Paid Ads",
    "price": 750,
    "billing": "month"
  },
  "paid-ads-professional": {
    "name": "Professional Ads Package",
    "service": "Paid Ads",
    "price": 1500,
    "billing": "month"
  },
  "paid-ads-premium": {
    "name": "Premium Ads Package",
    "service": "Paid Ads",
    "price": 3500,
    "billing": "month"
  },
  "ai-automation-starter": {
    "name": "Basic AI Package",
    "service": "AI Automation",
    "price": 499
  },
  "ai-automation-standard": {
    "name": "Standard AI Package",
    "service": "AI Automation",
    "price": 999
  },
  "ai-automation-professional": {
    "name": "Professional AI Package",
    "service": "AI Automation",
    "price": 1999
  },
  "ai-automation-premium": {
    "name": "Premium AI Package",
    "service": "AI Automation",
    "price": 3999
  },
  "mobile-app-startup": {
    "name": "Startup App Package",
    "service": "Mobile App",
    "price": 2999
  },
  "mobile-app-business-elite": {
    "name": "Business Elite Package",
    "service": "Mobile App",
    "price": 8999
  },
  "mobile-app-ultimate": {
    "name": "Ultimate App Package",
    "service": "Mobile App",
    "price": 11999
  },
  "3d-website-design-ultimate": {
    "name": "Ultimate Website Package",
    "service": "Website Design",
    "price": 2499
  },
  "e-commerce-starter": {
    "name": "Basic E-Commerce Package",
    "service": "E-Commerce",
    "price": 999
  },
  "e-commerce-professional": {
    "name": "Professional E-Commerce Package",
    "service": "E-Commerce",
    "price": 1999
  },
  "e-commerce-premium": {
    "name": "Premium E-Commerce Package",
    "service": "E-Commerce",
    "price": 3499
  },
  "e-commerce-ultimate": {
    "name": "Ultimate E-Commerce Package",
    "service": "E-Commerce",
    "price": 5999
  }
};
export function resolvePackage(id: string | undefined) { return id && Object.hasOwn(packages, id) ? packages[id] : undefined; }
