"use client";

import { usePathname, useRouter } from "next/navigation";
import { Home, Calendar, GraduationCap, Clock, BookOpen, User } from "lucide-react";

interface NavItem {
  icon: typeof Home;
  label: string;
  route: string;
}

interface BottomNavProps {
  items: NavItem[];
  activeColor?: "blue" | "green" | "purple";
}

export function BottomNav({ items, activeColor = "blue" }: BottomNavProps) {
  const router = useRouter();
  const pathname = usePathname();

  const colorClasses = {
    blue: {
      activeBg: "bg-blue-600",
      activeText: "text-blue-600",
      inactive: "text-gray-400",
    },
    green: {
      activeBg: "bg-green-600",
      activeText: "text-green-600",
      inactive: "text-gray-400",
    },
    purple: {
      activeBg: "bg-purple-600",
      activeText: "text-purple-600",
      inactive: "text-gray-400",
    },
  };

  const colors = colorClasses[activeColor];

  const isActive = (route: string) => {
    if (route === pathname) return true;
    // For exact matches like /admin, don't match sub-routes
    if (route.endsWith("/admin") || route.endsWith("/assistant") || route.endsWith("/teacher")) {
      return pathname === route;
    }
    // For other routes, match if pathname starts with route
    return pathname.startsWith(route + "/") || pathname === route;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-20">
      <div className="flex items-center justify-around px-2 py-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.route);
          
          return (
            <button
              key={item.route}
              onClick={() => router.push(item.route)}
              className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl active:bg-gray-100"
            >
              {active ? (
                <div className={`w-6 h-6 ${colors.activeBg} rounded-lg flex items-center justify-center`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              ) : (
                <Icon className={`h-6 w-6 ${colors.inactive}`} />
              )}
              <span className={`text-xs font-medium ${
                active ? colors.activeText : "text-gray-500"
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
