"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Bell,
  User,
  Home,
  BookOpen,
  Clock,
  Settings,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

export default function TeacherDashboardPage() {
  const router = useRouter();

  const upcomingClasses = [
    {
      id: "1",
      module: "Mathématiques Avancées",
      moduleCode: "MATH301",
      day: "Lundi",
      time: "08:00 - 10:00",
      room: "A101",
      type: "cours",
      color: "bg-blue-500",
    },
    {
      id: "2",
      module: "Algorithmique",
      moduleCode: "ALG201",
      day: "Mardi",
      time: "14:00 - 16:00",
      room: "B201",
      type: "td",
      color: "bg-green-500",
    },
    {
      id: "3",
      module: "Bases de Données",
      moduleCode: "BD201",
      day: "Mercredi",
      time: "09:00 - 12:00",
      room: "Lab1",
      type: "tp",
      color: "bg-purple-500",
    },
  ];

  const personalInfo = {
    name: "Prof. Youssef Idrissi",
    email: "y.idrissi@ensa.ma",
    phone: "+212 6XX XXX XXX",
    address: "ENSA Tétouan, Tétouan, Maroc",
    contractStart: "01/09/2024",
    contractEnd: "30/06/2025",
    modulesCount: 4,
    totalHours: 12,
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                Professeur Vacataire
              </h1>
              <p className="text-xs text-gray-500">Tableau de bord</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-full hover:bg-gray-100 active:bg-gray-200">
              <Bell className="h-5 w-5 text-gray-600" />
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
            Consultez votre planning et vos informations
          </p>
        </motion.div>

        {/* Personal Information Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white rounded-2xl p-5 border border-gray-200 mb-6"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {personalInfo.name}
              </h3>
              <p className="text-sm text-gray-500">Professeur Vacataire</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="text-gray-700">{personalInfo.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-gray-400" />
              <span className="text-gray-700">{personalInfo.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-gray-400" />
              <span className="text-gray-700">{personalInfo.address}</span>
            </div>
            <div className="pt-3 border-t border-gray-100 grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Contrat</div>
                <div className="text-sm font-medium text-gray-900">
                  {personalInfo.contractStart} - {personalInfo.contractEnd}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Modules / Heures</div>
                <div className="text-sm font-medium text-gray-900">
                  {personalInfo.modulesCount} modules • {personalInfo.totalHours}h/semaine
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Action: Schedule Consultation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mb-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Consultation
          </h3>
          <button
            onClick={() => router.push("/teacher/schedule")}
            className="w-full relative overflow-hidden bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group text-left"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                <Calendar className="h-7 w-7 text-blue-600" />
              </div>
              <h4 className="text-sm font-semibold text-gray-900 mb-1">
                Consulter emploi du temps
              </h4>
              <p className="text-xs text-gray-500 leading-tight">
                Voir votre planning hebdomadaire
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"></div>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
          </button>
        </motion.div>

        {/* Upcoming Classes Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Prochains cours
            </h3>
            <button
              onClick={() => router.push("/teacher/schedule")}
              className="text-sm text-blue-600 font-medium"
            >
              Voir tout
            </button>
          </div>
          <div className="space-y-3">
            {upcomingClasses.map((classItem, index) => (
              <motion.div
                key={classItem.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 ${classItem.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        {classItem.moduleCode}
                      </span>
                      <Badge
                        variant="secondary"
                        className="text-xs bg-gray-100 text-gray-700"
                      >
                        {classItem.type.toUpperCase()}
                      </Badge>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">
                      {classItem.module}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {classItem.day}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {classItem.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {classItem.room}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Administration Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="mb-6"
        >
          <Button
            onClick={() => {
              // In a real app, this would open a contact form or email
              window.location.href = "mailto:admin@ensa.ma?subject=Contact%20-%20Professeur%20Vacataire";
            }}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-xl h-12"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Contacter l&apos;administration
          </Button>
        </motion.div>
      </main>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom z-20">
        <div className="flex items-center justify-around px-2 py-2">
          <button className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl active:bg-gray-100">
            <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center">
              <Home className="h-4 w-4 text-white" />
            </div>
            <span className="text-xs font-medium text-purple-600">Accueil</span>
          </button>
          <button
            onClick={() => router.push("/teacher/schedule")}
            className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl active:bg-gray-100"
          >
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
