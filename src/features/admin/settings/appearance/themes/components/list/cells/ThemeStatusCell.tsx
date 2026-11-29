
import type { ICellRendererParams } from "ag-grid-community";
import { Badge } from "@/components/ui/badge";
import type { ThemePreset } from "../../../theme.types";

const ThemeStatusCell = ({
    value,
}: ICellRendererParams<ThemePreset, boolean>) => (
    <Badge variant={value ? "default" : "secondary"}>
        {value ? "Active" : "Inactive"}
    </Badge>
);

export default ThemeStatusCell;
