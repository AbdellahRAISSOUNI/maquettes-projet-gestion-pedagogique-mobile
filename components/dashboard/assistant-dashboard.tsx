"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Calendar, Clock, Users } from "lucide-react";

export function AssistantDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tableau de bord Professeur Assistant</h1>
        <p className="text-muted-foreground">
          Gérez vos modules et activités pédagogiques
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Mes Modules</CardDescription>
            <CardTitle className="text-2xl">6</CardTitle>
          </CardHeader>
          <CardContent>
            <BookOpen className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Heures cette semaine</CardDescription>
            <CardTitle className="text-2xl">18h</CardTitle>
          </CardHeader>
          <CardContent>
            <Clock className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Réunions</CardDescription>
            <CardTitle className="text-2xl">3</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Mes Modules</CardTitle>
            <CardDescription>Consulter et gérer vos modules</CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Emploi du temps</CardTitle>
            <CardDescription>Voir votre planning</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

