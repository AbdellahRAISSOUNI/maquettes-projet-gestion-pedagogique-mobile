"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  GraduationCap,
  Users,
  Calendar,
  Clock,
  ArrowRight,
  LogIn,
  Bell,
  Settings,
  Shield,
  UserCheck,
  Briefcase,
} from "lucide-react";

export default function Home() {
  const router = useRouter();

  const userTypes = [
    {
      icon: Shield,
      title: "Directeur Adjoint",
      description: "Gestion complète du système",
      route: "/login",
      color: "from-blue-500 to-blue-600",
      emoji: "👔",
    },
    {
      icon: UserCheck,
      title: "Professeur Assistant",
      description: "Gestion de vos modules",
      route: "/login",
      color: "from-green-500 to-green-600",
      emoji: "👨‍🏫",
    },
    {
      icon: Briefcase,
      title: "Professeur Vacataire",
      description: "Consultation et planning",
      route: "/login",
      color: "from-purple-500 to-purple-600",
      emoji: "💼",
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: "Gestion des Modules",
      description: "Organisez vos modules pédagogiques",
      color: "bg-blue-500",
    },
    {
      icon: Calendar,
      title: "Emploi du Temps",
      description: "Planifiez vos activités",
      color: "bg-purple-500",
    },
    {
      icon: Users,
      title: "Gestion des Utilisateurs",
      description: "Administrez les comptes",
      color: "bg-green-500",
    },
    {
      icon: Clock,
      title: "Réunions",
      description: "Organisez vos réunions",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">ENSA Tétouan</h1>
              <p className="text-xs text-gray-500">Système de Gestion Pédagogique</p>
            </div>
          </div>
          <Button
            onClick={() => router.push("/login")}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <LogIn className="h-4 w-4 mr-2" />
            Connexion
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <main className="px-4 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-lg">
              <GraduationCap className="h-10 w-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenue sur ENSA-SMS
          </h2>
          <p className="text-base text-gray-600 max-w-md mx-auto">
            Plateforme moderne de gestion pédagogique pour l&apos;École Nationale
            des Sciences Appliquées de Tétouan
          </p>
        </motion.div>

        {/* User Types */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Types d&apos;utilisateurs
          </h3>
          <div className="space-y-3">
            {userTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    onClick={() => router.push(type.route)}
                    className="w-full bg-white rounded-2xl p-4 border border-gray-200 hover:shadow-md transition-all text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${type.color} rounded-xl flex items-center justify-center text-2xl`}>
                        {type.emoji}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base font-semibold text-gray-900 mb-1">
                          {type.title}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {type.description}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Fonctionnalités Principales
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-4 border border-gray-200 hover:shadow-md transition-all"
                >
                  <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 1 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white text-center mb-8"
        >
          <h3 className="text-xl font-bold mb-2">Prêt à commencer ?</h3>
          <p className="text-blue-100 mb-4 text-sm">
            Connectez-vous pour accéder à votre tableau de bord
          </p>
          <Button
            onClick={() => router.push("/login")}
            className="bg-white text-blue-600 hover:bg-blue-50 font-semibold"
          >
            Se connecter
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
