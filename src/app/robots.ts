import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
    const isProduction = process.env.VERCEL_ENV === "production";
    const baseUrl = "https://simonemilitzpodologa.com.br";

    if (!isProduction) {
        return {
            rules: {
                userAgent: "*",
                disallow: "/",
            },
        };
    }

    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: "/private/",
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    };
}
