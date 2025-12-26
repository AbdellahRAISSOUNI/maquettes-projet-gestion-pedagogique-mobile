"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  Calendar,
  Bell,
  User,
  Home,
  BookOpen,
  Clock,
  Settings,
  ChevronRight,
  FileText,
  Users,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function AssistantDashboardPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "meeting",
      title: "Réunion pédagogique",
      message: "Réunion prévue demain à 10h",
      time: "Il y a 2h",
      read: false,
    },
    {
      id: "2",
      type: "reminder",
      title: "Rappel",
      message: "Cahier de charges à envoyer",
      time: "Il y a 5h",
      read: false,
    },
    {
      id: "3",
      type: "update",
      title: "Mise à jour",
      message: "Nouveau module assigné",
      time: "Hier",
      read: true,
    },
  ]);

  const recentActivities = [
    {
      id: "1",
      icon: FileText,
      title: "Cahier de charges envoyé",
      description: "Module Mathématiques Avancées",
      time: "Il y a 2h",
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: "2",
      icon: Calendar,
      title: "Réunion planifiée",
      description: "Réunion pédagogique - Demain 10h",
      time: "Il y a 5h",
      color: "bg-green-100 text-green-600",
    },
    {
      id: "3",
      icon: BookOpen,
      title: "Module mis à jour",
      description: "Algorithmique - Nouveau contenu",
      time: "Hier",
      color: "bg-purple-100 text-purple-600",
    },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const mainActions = [
    {
      icon: Upload,
      title: "Envoyer cahier de charges",
      description: "Créer et envoyer vos cahiers de charges",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      route: "/assistant/cahier-charges",
    },
    {
      icon: Calendar,
      title: "Consulter emploi du temps",
      description: "Voir votre planning hebdomadaire",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      route: "/assistant/schedule",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Profile and Notifications */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                Professeur Assistant
              </h1>
              <p className="text-xs text-gray-500">Tableau de bord</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-full hover:bg-gray-100 active:bg-gray-200">
              <Bell className="h-5 w-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200">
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
            Gérez vos modules et activités pédagogiques
          </p>
        </motion.div>

        {/* Profile Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 mb-6 text-white"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold mb-1">Votre profil</h3>
              <p className="text-sm text-green-50 opacity-90">
                Professeur Assistant
              </p>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <User className="h-8 w-8 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xl font-bold mb-1">6</div>
              <div className="text-xs text-green-50 opacity-90">Modules</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-1">18h</div>
              <div className="text-xs text-green-50 opacity-90">
                Cette semaine
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Actions */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Actions Principales
          </h3>
          <div className="grid grid-cols-1 gap-3">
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
                    className="w-full relative overflow-hidden bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group text-left"
                  >
                    {/* Glassmorphism Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div
                        className={`w-14 h-14 ${action.bgColor} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`h-7 w-7 ${action.iconColor}`} />
                      </div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">
                        {action.title}
                      </h4>
                      <p className="text-xs text-gray-500 leading-tight">
                        {action.description}
                      </p>
                    </div>

                    {/* Gradient Overlay on Hover */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`}
                    ></div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Notifications Panel */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900">
              Notifications
            </h3>
            {unreadCount > 0 && (
              <Badge className="bg-red-500 text-white border-0">
                {unreadCount} nouveau{unreadCount > 1 ? "x" : ""}
              </Badge>
            )}
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <AnimatePresence>
              {notifications.slice(0, 3).map((notification, index) => {
                const Icon =
                  notification.type === "meeting"
                    ? Calendar
                    : notification.type === "reminder"
                    ? AlertCircle
                    : CheckCircle2;
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => markAsRead(notification.id)}
                    className={`flex items-start gap-3 p-4 border-b border-gray-100 last:border-0 active:bg-gray-50 cursor-pointer ${
                      !notification.read ? "bg-blue-50/50" : ""
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        notification.type === "meeting"
                          ? "bg-blue-100 text-blue-600"
                          : notification.type === "reminder"
                          ? "bg-orange-100 text-orange-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium text-gray-900">
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mb-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400">
                        {notification.time}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {notifications.length > 3 && (
              <button
                onClick={() => router.push("/assistant/notifications")}
                className="w-full p-4 text-sm text-blue-600 font-medium hover:bg-gray-50 active:bg-gray-100"
              >
                Voir toutes les notifications
              </button>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900">
              Activité Récente
            </h3>
            <button className="text-sm text-blue-600 font-medium">
              Voir tout
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3 p-4 border-b border-gray-100 last:border-0 active:bg-gray-50"
                >
                  <div
                    className={`w-10 h-10 ${activity.color} rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {activity.description}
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
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-20">
        <div className="flex items-center justify-around px-2 py-2">
          <button className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl active:bg-gray-100">
            <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center">
              <Home className="h-4 w-4 text-white" />
            </div>
            <span className="text-xs font-medium text-green-600">Accueil</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl active:bg-gray-100">
            <Calendar className="h-6 w-6 text-gray-400" />
            <span className="text-xs text-gray-500">Planning</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl active:bg-gray-100">
            <BookOpen className="h-6 w-6 text-gray-400" />
            <span className="text-xs text-gray-500">Modules</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl active:bg-gray-100">
            <User className="h-6 w-6 text-gray-400" />
            <span className="text-xs text-gray-500">Profil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
