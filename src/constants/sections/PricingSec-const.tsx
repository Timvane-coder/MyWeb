import { PricingTier } from "@/components/ui/PricingCard";
import { Cloud, Shield, Zap } from "lucide-react";

export const pricingTiers: PricingTier[] = [
    {
        name: 'Starter',
        monthlyPrice: 90000,
        yearlyPrice: 860,000,
        features: [
            'Basic alarm monitoring',
            'Mobile app access',
            'Email notifications',
            '24/7 monitoring center',
        ],
        cta: 'Starting Level',
        icon: Zap,
    },
    {
        name: 'Pro',
        monthlyPrice: 99000,
        yearlyPrice: 990,000,
        features: [
            'Advanced surveillance system',
            'Video analytics & storage',
            'Priority emergency response',
            'Environmental sensors',
            'Access control integration',
        ],
        cta: 'Go Pro',
        popular: true,
        icon: Shield,
    },
    {
        name: 'Enterprise',
        monthlyPrice: 120,000,
        yearlyPrice: 2,200,000,
        features: [
            'Unlimited camera coverage',
            'Real-time threat intelligence',
            '24/7 on-site security team',
            'Dedicated security consultant',
            'Custom security protocols',
            'Cybersecurity protection',
        ],
        cta: 'Contact Sales',
        icon: Cloud,
    },
]
