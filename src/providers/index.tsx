
"use client";

import type { ReactNode } from "react";
import { Suspense } from "react";

import QueryProvider from "./QueryProvider";
import ThemeProvider from "./ThemeProvider";
import AppearanceProvider from "./AppearanceProvider";

import { TooltipProvider } from "@/components/ui/tooltip";
import { AlertProvider } from "@/components/common/alert";
import { Toaster } from "@/components/ui/sonner";
import SitePreloader from "@/components/common/SitePreloader";

interface ProvidersProps {
    children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
    return (
        <QueryProvider>
            <ThemeProvider>
                <AppearanceProvider>
                    <TooltipProvider>
                        {/* <AlertProvider> */}
                        <Suspense fallback={null}>
                            <SitePreloader />
                        </Suspense>

                        {children}

                        <Toaster
                            position="top-right"
                            richColors
                        />
                        {/* </AlertProvider> */}
                        <AlertProvider />
                    </TooltipProvider>
                </AppearanceProvider>
            </ThemeProvider>
        </QueryProvider>
    );
}
