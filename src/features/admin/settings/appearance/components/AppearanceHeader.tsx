import { Palette } from 'lucide-react';

export default function AppearanceHeader() {
    return (
        <div className="flex items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Palette size={24} strokeWidth={2} />
            </div>

            <div>
                <h1 className="text-lg font-bold tracking-tight leading-relaxed text-foreground sm:text-xl">
                    Appearance Settings
                </h1>

                <p className="text-xs text-muted-foreground">
                    Manage your portfolio theme, colors,
                    typography, layout and more.
                </p>
            </div>
        </div>
    )
}
