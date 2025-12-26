"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Send,
  GraduationCap,
  Clock,
  Bell,
  User,
  Home,
  BookOpen,
  Users,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/layouts/bottom-nav";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Accueil", route: "/admin" },
    { icon: Calendar, label: "Réunions", route: "/admin/meetings" },
    { icon: GraduationCap, label: "Formations", route: "/admin/formations" },
    { icon: Clock, label: "Planning", route: "/admin/schedule" },
  ];

  const mainActions = [
    {
      icon: Calendar,
      title: "Planifier une réunion",
      description: "Organiser et planifier les réunions",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      route: "/admin/meetings",
    },
    {
      icon: Send,
      title: "Envoyer cahier de charges",
      description: "Créer et envoyer les cahiers de charges",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      route: "/admin/send",
    },
    {
      icon: GraduationCap,
      title: "Traiter formation",
      description: "Gérer les formations initiales et continues",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
      route: "/admin/formations",
    },
    {
      icon: Clock,
      title: "Élaborer emploi du temps",
      description: "Créer et modifier les emplois du temps",
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
      route: "/admin/schedule",
    },
  ];

  const quickStats = [
    { label: "Réunions", value: "12", icon: Calendar, color: "text-blue-600" },
    { label: "Formations", value: "8", icon: GraduationCap, color: "text-green-600" },
    { label: "Modules", value: "24", icon: BookOpen, color: "text-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Profile and Notifications */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                Directeur Adjoint
              </h1>
              <p className="text-xs text-gray-500">Tableau de bord</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsNotificationsOpen(true)}
              className="relative p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button
              onClick={() => setIsLogoutDialogOpen(true)}
              className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <Settings className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 pt-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            Bonjour 👋
          </h2>
          <p className="text-sm text-gray-600">
            Gérez l&apos;ensemble du système pédagogique
          </p>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {quickStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-center w-10 h-10 bg-gray-50 rounded-xl mb-2">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Actions Grid */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Actions Principales
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {mainActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    onClick={() => router.push(action.route)}
                    className="w-full relative overflow-hidden bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group"
                  >
                    {/* Glassmorphism Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <div className={`w-14 h-14 ${action.bgColor} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`h-7 w-7 ${action.iconColor}`} />
                      </div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1 text-left">
                        {action.title}
                      </h4>
                      <p className="text-xs text-gray-500 text-left leading-tight">
                        {action.description}
                      </p>
                    </div>

                    {/* Gradient Overlay on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}></div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900">
              Activité Récente
            </h3>
            <button className="text-sm text-blue-600 font-medium">
              Voir tout
            </button>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {[
              {
                icon: Calendar,
                title: "Réunion planifiée",
                subtitle: "Réunion pédagogique - Demain 10h",
                time: "Il y a 2h",
                color: "bg-blue-100 text-blue-600",
              },
              {
                icon: Send,
                title: "Cahier de charges envoyé",
                subtitle: "Module Mathématiques Avancées",
                time: "Il y a 5h",
                color: "bg-purple-100 text-purple-600",
              },
              {
                icon: GraduationCap,
                title: "Formation traitée",
                subtitle: "Formation Continue - Master",
                time: "Hier",
                color: "bg-green-100 text-green-600",
              },
            ].map((activity, index) => {
              const Icon = activity.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3 p-4 border-b border-gray-100 last:border-0 active:bg-gray-50"
                >
                  <div className={`w-10 h-10 ${activity.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {activity.subtitle}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {activity.time}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <BottomNav items={navItems} activeColor="blue" />

      {/* Notifications Sheet */}
      <Sheet open={isNotificationsOpen} onOpenChange={setIsNotificationsOpen}>
        <SheetContent side="right" className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Notifications</SheetTitle>
            <SheetDescription>
              Vos notifications et alertes récentes
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-3">
            {[
              {
                id: "1",
                title: "Réunion planifiée",
                message: "Réunion pédagogique prévue demain à 10h",
                time: "Il y a 2h",
                read: false,
              },
              {
                id: "2",
                title: "Cahier de charges envoyé",
                message: "Module Mathématiques Avancées",
                time: "Il y a 5h",
                read: false,
              },
              {
                id: "3",
                title: "Formation traitée",
                message: "Formation Continue - Master",
                time: "Hier",
                read: true,
              },
            ].map((notification) => (
              <div
                key={notification.id}
                className={`p-4 rounded-xl border ${
                  !notification.read
                    ? "bg-blue-50 border-blue-200"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">
                      {notification.title}
                    </h4>
                    <p className="text-xs text-gray-600 mb-2">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-400">{notification.time}</p>
                  </div>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      {/* Logout Confirmation Dialog */}
      <Dialog open={isLogoutDialogOpen} onOpenChange={setIsLogoutDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Déconnexion</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir vous déconnecter ?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setIsLogoutDialogOpen(false)}
              className="w-full sm:w-auto"
            >
              Annuler
            </Button>
            <Button
              onClick={() => {
                setIsLogoutDialogOpen(false);
                router.push("/login");
              }}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Se déconnecter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
