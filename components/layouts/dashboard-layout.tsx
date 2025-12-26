"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { authApi } from "@/lib/api";
import type { User, UserRole } from "@/lib/types";
import {
  BookOpen,
  Menu,
  LogOut,
  Users,
  Calendar,
  Settings,
  Home,
  GraduationCap,
  Clock,
} from "lucide-react";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: UserRole;
}

export function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await authApi.getCurrentUser();
        if (response.success && response.data) {
          setUser(response.data);
        } else {
          router.push("/login");
        }
      } catch (error) {
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  const handleLogout = async () => {
    await authApi.logout();
    router.push("/login");
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "Administrateur";
      case "professeur_assistant":
        return "Professeur Assistant";
      case "professeur_vacataire":
        return "Professeur Vacataire";
      default:
        return "Utilisateur";
    }
  };

  const getNavItems = () => {
    const baseItems = [
      { href: `/${role === "admin" ? "admin" : role === "professeur_assistant" ? "assistant" : "teacher"}`, label: "Tableau de bord", icon: Home },
    ];

    if (role === "admin") {
      return [
        ...baseItems,
        { href: "/admin/formations", label: "Formations", icon: GraduationCap },
        { href: "/admin/modules", label: "Modules", icon: BookOpen },
        { href: "/admin/users", label: "Utilisateurs", icon: Users },
        { href: "/admin/schedules", label: "Emploi du temps", icon: Clock },
        { href: "/admin/meetings", label: "Réunions", icon: Calendar },
      ];
    } else {
      return [
        ...baseItems,
        { href: `/${role === "professeur_assistant" ? "assistant" : "teacher"}/modules`, label: "Mes Modules", icon: BookOpen },
        { href: `/${role === "professeur_assistant" ? "assistant" : "teacher"}/schedules`, label: "Emploi du temps", icon: Clock },
        { href: `/${role === "professeur_assistant" ? "assistant" : "teacher"}/meetings`, label: "Réunions", icon: Calendar },
      ];
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold">ENSA-SMS</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 p-4 border-b">
              <BookOpen className="h-6 w-6 text-primary" />
              <div>
                <h2 className="font-semibold">ENSA-SMS</h2>
                <p className="text-xs text-muted-foreground">
                  {user && `${user.prenom} ${user.nom}`}
                </p>
                <p className="text-xs text-muted-foreground">
                  {getRoleLabel(role)}
                </p>
              </div>
            </div>

            <nav className="flex-1 p-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Button
                    key={item.href}
                    variant={isActive ? "secondary" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => {
                      router.push(item.href);
                      setSidebarOpen(false);
                    }}
                  >
                    <Icon className="mr-2 h-4 w-4" />
                    {item.label}
                  </Button>
                );
              })}
            </nav>

            <div className="p-4 border-t">
              <Button
                variant="ghost"
                className="w-full justify-start text-destructive"
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Déconnexion
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64">
          <div className="container mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

