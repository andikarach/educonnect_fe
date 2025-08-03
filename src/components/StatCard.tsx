import { ReactNode } from "react";
import { FaArrowCircleDown, FaArrowCircleUp } from "react-icons/fa";
import clsx from "clsx";

type Props = {
    icon?: ReactNode;
    title: string;
    value: ReactNode;
    delta?: string;
    deltaDesc?: string;
    trend?: "up" | "down" | "neutral";
    footnote?: string;
};

export default function StatCard({
    icon,
    title,
    value,
    delta,
    deltaDesc,
    trend = "neutral",
    footnote,
}: Props) {
    const trendColor =
        trend === "up"
            ? "text-green-600"
            : trend === "down"
                ? "text-red-600"
                : "text-gray-500";

    const TrendIcon = trend === "up" ? FaArrowCircleUp : trend === "down" ? FaArrowCircleDown : null;

    return (
        <div className="bg-white p-4 rounded-md shadow-sm border border-gray-100">
            <div className="flex items-start justify-between">
                <div className="text-sm font-medium text-gray-500">{title}</div>
                {icon}
            </div>

            <div className="mt-2 text-3xl font-semibold">{value}</div>

            {(delta || footnote) && (
                <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
                    {delta && (
                        <span className={clsx("flex items-center gap-1 font-medium", trendColor)}>
                            {TrendIcon && <TrendIcon size={14} />}
                            {delta}
                        </span>
                    )}
                    {deltaDesc && <span className="text-gray-400">• {deltaDesc}</span>}
                    {footnote && <span>{footnote}</span>
                    }
                </div>
            )}
        </div>
    );
}
