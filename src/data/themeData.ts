export interface ThemeColors {
    background: string;
    foreground: string;
    primary: string;
    primaryForeground: string;
    primaryGlow: string;
    secondary: string;
    secondaryForeground: string;
    muted: string;
    mutedForeground: string;
    accent: string;
    accentForeground: string;
    gradientHero: string;
    gradientCard: string;
    gradientAccent: string;
}

export interface ThemeFeature {
    title: string;
    description: string;
    icon: 'leaf' | 'star' | 'heart' | 'award' | 'zap' | 'shield';
}

export interface ThemeConfig {
    colors: ThemeColors;
    description: string;
    features: ThemeFeature[];
}

export const defaultTheme: ThemeConfig = {
    colors: {
        background: "41 21% 97%",
        foreground: "28 25% 15%",
        primary: "78 25% 45%",
        primaryForeground: "41 21% 97%",
        primaryGlow: "78 40% 75%",
        secondary: "41 35% 88%",
        secondaryForeground: "28 25% 15%",
        muted: "41 20% 92%",
        mutedForeground: "28 15% 55%",
        accent: "45 85% 70%",
        accentForeground: "28 25% 15%",
        gradientHero: "linear-gradient(135deg, hsl(41 35% 88%), hsl(78 40% 85%))",
        gradientCard: "linear-gradient(180deg, hsl(41 21% 97%), hsl(41 25% 94%))",
        gradientAccent: "linear-gradient(135deg, hsl(45 85% 70%), hsl(45 75% 60%))",
    },
    description: "Discover our luxurious collection of handmade herbal soaps, crafted with the finest natural ingredients to nourish and pamper your skin.",
    features: [
        { title: "100% Natural", description: "Made with pure, organic ingredients", icon: "leaf" },
        { title: "Handcrafted", description: "Carefully made in small batches", icon: "award" },
        { title: "Skin Loving", description: "Gentle and nourishing formulas", icon: "heart" }
    ]
};

export const themes: Record<string, ThemeConfig> = {
    lavender: {
        colors: {
            background: "260 20% 98%",
            foreground: "260 40% 15%",
            primary: "260 30% 55%",
            primaryForeground: "260 20% 98%",
            primaryGlow: "260 50% 85%",
            secondary: "260 30% 92%",
            secondaryForeground: "260 40% 15%",
            muted: "260 15% 94%",
            mutedForeground: "260 20% 50%",
            accent: "280 60% 70%",
            accentForeground: "260 40% 15%",
            gradientHero: "linear-gradient(135deg, hsl(260 30% 92%), hsl(280 40% 88%))",
            gradientCard: "linear-gradient(180deg, hsl(260 20% 98%), hsl(260 15% 95%))",
            gradientAccent: "linear-gradient(135deg, hsl(280 60% 70%), hsl(300 50% 60%))",
        },
        description: "Immerse yourself in the calming essence of Lavender. Our handcrafted lavender soaps are designed to soothe your senses and relax your spirit.",
        features: [
            { title: "Calming", description: "Promotes relaxation and sleep", icon: "heart" },
            { title: "Handmade", description: "Artisan crafted with care", icon: "award" },
            { title: "Pure Lavender", description: "Real essential oil infusion", icon: "leaf" }
        ]
    },
    charcoal: {
        colors: {
            background: "210 10% 96%",
            foreground: "210 20% 10%",
            primary: "210 5% 25%",
            primaryForeground: "210 10% 96%",
            primaryGlow: "210 10% 70%",
            secondary: "210 10% 88%",
            secondaryForeground: "210 20% 10%",
            muted: "210 5% 90%",
            mutedForeground: "210 10% 45%",
            accent: "180 40% 45%",
            accentForeground: "210 10% 96%",
            gradientHero: "linear-gradient(135deg, hsl(210 10% 88%), hsl(210 5% 82%))",
            gradientCard: "linear-gradient(180deg, hsl(210 10% 96%), hsl(210 5% 92%))",
            gradientAccent: "linear-gradient(135deg, hsl(180 40% 45%), hsl(190 35% 40%))",
        },
        description: "Deeply cleanse and detoxify with our Activated Charcoal collection. Powered by nature's purest carbon to draw out impurities for a flawless glow.",
        features: [
            { title: "Detoxifying", description: "Deeply cleanses pores", icon: "zap" },
            { title: "Eco Friendly", description: "Sustainably sourced carbon", icon: "leaf" },
            { title: "Pure Glow", description: "Reveals natural radiance", icon: "star" }
        ]
    },
    lemon: {
        colors: {
            background: "50 30% 98%",
            foreground: "50 40% 15%",
            primary: "45 90% 45%",
            primaryForeground: "50 30% 98%",
            primaryGlow: "50 100% 80%",
            secondary: "50 100% 92%",
            secondaryForeground: "50 40% 15%",
            muted: "50 30% 94%",
            mutedForeground: "50 20% 50%",
            accent: "35 90% 60%",
            accentForeground: "50 40% 15%",
            gradientHero: "linear-gradient(135deg, hsl(50 100% 92%), hsl(45 90% 85%))",
            gradientCard: "linear-gradient(180deg, hsl(50 30% 98%), hsl(45 40% 95%))",
            gradientAccent: "linear-gradient(135deg, hsl(35 90% 60%), hsl(25 85% 55%))",
        },
        description: "Awaken your skin with the zest of sun-ripened Lemons. Our citrus-infused soaps provide an energizing burst of freshness to start your day.",
        features: [
            { title: "Energizing", description: "Zesty citrus scent", icon: "zap" },
            { title: "Brightening", description: "Natural vitamin C boost", icon: "star" },
            { title: "Refreshing", description: "Cool and clean feel", icon: "leaf" }
        ]
    },
    rose: {
        colors: {
            background: "350 30% 98%",
            foreground: "350 40% 15%",
            primary: "350 50% 60%",
            primaryForeground: "350 30% 98%",
            primaryGlow: "350 70% 85%",
            secondary: "350 60% 94%",
            secondaryForeground: "350 40% 15%",
            muted: "350 20% 94%",
            mutedForeground: "350 20% 55%",
            accent: "340 80% 80%",
            accentForeground: "350 40% 15%",
            gradientHero: "linear-gradient(135deg, hsl(350 60% 94%), hsl(340 70% 92%))",
            gradientCard: "linear-gradient(180deg, hsl(350 30% 98%), hsl(340 40% 96%))",
            gradientAccent: "linear-gradient(135deg, hsl(340 80% 80%), hsl(330 70% 75%))",
        },
        description: "Indulge in the romantic aroma of fresh Roses. Our rose-petal soaps are gently formulated to hydrate and leave your skin delicately scented.",
        features: [
            { title: "Hydrating", description: "Locks in natural moisture", icon: "heart" },
            { title: "Romantic", description: "Exquisite floral fragrance", icon: "star" },
            { title: "Gentle", description: "Perfect for sensitive skin", icon: "award" }
        ]
    },
    honey: {
        colors: {
            background: "35 50% 98%",
            foreground: "35 40% 15%",
            primary: "35 80% 45%",
            primaryForeground: "35 50% 98%",
            primaryGlow: "40 90% 80%",
            secondary: "40 90% 94%",
            secondaryForeground: "35 40% 15%",
            muted: "35 30% 94%",
            mutedForeground: "35 20% 50%",
            accent: "45 100% 65%",
            accentForeground: "35 40% 15%",
            gradientHero: "linear-gradient(135deg, hsl(40 90% 94%), hsl(45 100% 90%))",
            gradientCard: "linear-gradient(180deg, hsl(35 50% 98%), hsl(40 60% 95%))",
            gradientAccent: "linear-gradient(135deg, hsl(45 100% 65%), hsl(50 100% 55%))",
        },
        description: "Nourish your skin with the golden goodness of pure Honey. Naturally antibacterial and deeply moisturizing for a sweet, healthy complexion.",
        features: [
            { title: "Nourishing", description: "Rich in antioxidants", icon: "heart" },
            { title: "Antibacterial", description: "Naturally keeps skin clean", icon: "shield" },
            { title: "Silky Smooth", description: "Extreme hydration power", icon: "star" }
        ]
    },
    tea_tree: {
        colors: {
            background: "140 20% 97%",
            foreground: "140 40% 15%",
            primary: "140 40% 35%",
            primaryForeground: "140 20% 97%",
            primaryGlow: "140 40% 80%",
            secondary: "140 30% 90%",
            secondaryForeground: "140 40% 15%",
            muted: "140 15% 92%",
            mutedForeground: "140 20% 50%",
            accent: "120 50% 50%",
            accentForeground: "140 20% 97%",
            gradientHero: "linear-gradient(135deg, hsl(140 30% 90%), hsl(120 40% 85%))",
            gradientCard: "linear-gradient(180deg, hsl(140 20% 97%), hsl(130 15% 94%))",
            gradientAccent: "linear-gradient(135deg, hsl(120 50% 50%), hsl(100 40% 45%))",
        },
        description: "Experience the purifying power of Tea Tree. Our antibacterial herbal soaps are crafted to clear blemishes and keep your skin refreshed.",
        features: [
            { title: "Purifying", description: "Clears and calms skin", icon: "shield" },
            { title: "Herbal Care", description: "Botanical power blend", icon: "leaf" },
            { title: "Blemish Control", description: "Targeted skin support", icon: "star" }
        ]
    },
    clothing: {
        colors: {
            background: "220 20% 98%",
            foreground: "220 40% 10%",
            primary: "220 60% 45%",
            primaryForeground: "0 0% 100%",
            primaryGlow: "220 70% 85%",
            secondary: "220 30% 92%",
            secondaryForeground: "220 40% 10%",
            muted: "220 15% 94%",
            mutedForeground: "220 20% 50%",
            accent: "15 80% 60%",
            accentForeground: "0 0% 100%",
            gradientHero: "linear-gradient(135deg, hsl(220 30% 92%), hsl(200 40% 88%))",
            gradientCard: "linear-gradient(180deg, hsl(220 20% 98%), hsl(220 15% 95%))",
            gradientAccent: "linear-gradient(135deg, hsl(15 80% 60%), hsl(25 75% 55%))",
        },
        description: "Elevate your style with our premium collection. Each piece is designed for comfort and crafted with high-quality materials to make a statement.",
        features: [
            { title: "Premium Fabric", description: "High-quality, durable materials", icon: "star" },
            { title: "Perfect Fit", description: "Designed for all-day comfort", icon: "award" },
            { title: "Modern Style", description: "Timeless designs for any occasion", icon: "zap" }
        ]
    },
    electronics: {
        colors: {
            background: "240 10% 4%",
            foreground: "0 0% 100%",
            primary: "190 90% 50%",
            primaryForeground: "240 10% 4%",
            primaryGlow: "190 90% 70%",
            secondary: "240 5% 15%",
            secondaryForeground: "0 0% 100%",
            muted: "240 5% 10%",
            mutedForeground: "240 5% 60%",
            accent: "280 80% 60%",
            accentForeground: "0 0% 100%",
            gradientHero: "linear-gradient(135deg, hsl(240 10% 10%), hsl(240 10% 4%))",
            gradientCard: "linear-gradient(135deg, hsl(240 10% 12%), hsl(240 10% 8%))",
            gradientAccent: "linear-gradient(135deg, hsl(190 90% 50%), hsl(280 80% 60%))",
        },
        description: "Discover the future of technology. Our high-performance electronics combine cutting-edge innovation with sleek, modern design for the ultimate experience.",
        features: [
            { title: "High Tech", description: "Cutting-edge performance", icon: "zap" },
            { title: "Sleek Design", description: "Modern and minimalist aesthetic", icon: "star" },
            { title: "Reliability", description: "Built to last and perform", icon: "shield" }
        ]
    }
};

export const getThemeForProduct = (productName: string): ThemeConfig => {
    const name = productName.toLowerCase();
    if (name.includes('lavender')) return themes.lavender;
    if (name.includes('charcoal') || name.includes('carbon')) return themes.charcoal;
    if (name.includes('lemon') || name.includes('citrus') || name.includes('lime')) return themes.lemon;
    if (name.includes('rose')) return themes.rose;
    if (name.includes('honey') || name.includes('bee')) return themes.honey;
    if (name.includes('tea tree')) return themes.tea_tree;

    // New general categories
    if (name.includes('t-shirt') || name.includes('shirt') || name.includes('cloth') || name.includes('apparel') || name.includes('wear') || name.includes('jeans') || name.includes('hoodie') || name.includes('jacket') || name.includes('tshirt')) return themes.clothing;
    if (name.includes('phone') || name.includes('laptop') || name.includes('tech') || name.includes('gadget') || name.includes('electronic')) return themes.electronics;

    // Smarter generic generation
    const isClothing = name.includes('shirt') || name.includes('jean') || name.includes('dress');
    const isTech = name.includes('module') || name.includes('sensor') || name.includes('circuit');

    const baseTheme = isClothing ? themes.clothing : (isTech ? themes.electronics : defaultTheme);

    return {
        ...baseTheme,
        description: `Experience the luxury of our premium ${productName}. Crafted with care and excellence to provide you with the best experience possible.`,
        features: baseTheme.features || [
            { title: "Premium Quality", description: "Excellence in every detail", icon: "star" },
            { title: "Trusted Brand", description: "Built on years of expertise", icon: "shield" },
            { title: "Exceptional Value", description: "Quality you can feel", icon: "award" }
        ]
    };
};
