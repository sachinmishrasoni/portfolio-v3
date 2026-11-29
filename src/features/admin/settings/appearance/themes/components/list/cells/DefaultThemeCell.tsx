
import type { ICellRendererParams } from "ag-grid-community";
import { FiStar } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import type { ThemePreset } from "../../../theme.types";

const DefaultThemeCell = ({
    value,
}: ICellRendererParams<ThemePreset, boolean>) => {
    if (!value) {
        return <span className="text-sm text-muted-foreground">—</span>;
    }

    return (
        <Badge variant="outline" className="gap-1">
            <FiStar className="size-3 text-amber-500" />
            Default
        </Badge>
    );
};

export default DefaultThemeCell;
