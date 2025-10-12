import { PricingTier } from "@/components/ui/PricingCard";
import { Cloud, Shield, Zap } from "lucide-react";

export const pricingTiers: PricingTier[] = [
    {
        name: 'Starter',
        monthlyPrice: 9,
        yearlyPrice: 86,
        features: [
            'Basic alarm monitoring',
            'Mobile app access',
            'Email notifications',
            '24/7 monitoring center',
        ],
        cta: 'Start Free Trial',
        icon: Zap,
    },
    {
        name: 'Pro',
        monthlyPrice: 99,
        yearlyPrice: 990,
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
        monthlyPrice: 299,
        yearlyPrice: 2990,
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
