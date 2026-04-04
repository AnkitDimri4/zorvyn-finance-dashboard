import React from "react";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";

export const OnlineIndicator = () => {
  const isOnline = useOnlineStatus();

  const colorClass = isOnline ? "bg-emerald-500" : "bg-rose-500";
  const textClass = isOnline ? "text-emerald-600" : "text-rose-600";
  const label = isOnline ? "Online" : "Offline";

  return (
    <div className="flex items-center gap-1 rounded-full bg-slate-900/5 px-2 py-0.5 text-[10px] font-medium md:text-xs">
      <span className={`h-2 w-2 rounded-full ${colorClass}`} />
      <span className={textClass}>{label}</span>
    </div>
  );
};