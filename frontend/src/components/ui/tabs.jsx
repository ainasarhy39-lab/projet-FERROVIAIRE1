import * as React from "react";
import { Tabs as RadixTabs } from "radix-ui";
import { cn } from "@/lib/utils";

const Tabs = RadixTabs.Root;

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <RadixTabs.List
    ref={ref}
    data-slot="tabs-list"
    className={cn(
      "inline-flex flex-wrap items-center gap-1 w-full sm:w-auto max-w-full rounded-2xl sm:rounded-full border border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-1 text-muted-foreground shadow-sm",
      className
    )}
    {...props}
  />
));
TabsList.displayName = "TabsList";

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <RadixTabs.Trigger
    ref={ref}
    data-slot="tabs-trigger"
    className={cn(
      "inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-xl sm:rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[var(--primary)] data-[state=active]:to-[var(--primary-end)] data-[state=active]:text-primary-foreground data-[state=active]:shadow-[0_2px_14px_var(--primary-glow)] hover:text-foreground",
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = "TabsTrigger";

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <RadixTabs.Content
    ref={ref}
    data-slot="tabs-content"
    className={cn("mt-3 focus-visible:outline-none", className)}
    {...props}
  />
));
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
