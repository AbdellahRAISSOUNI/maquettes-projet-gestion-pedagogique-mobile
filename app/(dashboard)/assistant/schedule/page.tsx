"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Calendar as CalendarIcon,
  Clock,
  User,
  BookOpen,
  Building2,
  Filter,
  Grid,
  List,
} from "lucide-react";
import { format, addDays, startOfWeek } from "date-fns";
import { fr } from "date-fns/locale/fr";

interface ScheduleSlot {
  id: string;
  module: string;
  moduleCode: string;
  professor: string;
  room: string;
  day: string;
  startTime: string;
  endTime: string;
  moduleType: "cours" | "td" | "tp" | "examen";
  color: string;
  credits: number;
  volumeHoraire: number;
}

// Mock schedule data
const scheduleData: ScheduleSlot[] = [
  {
    id: "1",
    module: "Mathématiques Avancées",
    moduleCode: "MATH301",
    professor: "Prof. Ahmed Benali",
    room: "A101",
    day: "lundi",
    startTime: "08:00",
    endTime: "10:00",
    moduleType: "cours",
    color: "bg-blue-500",
    credits: 6,
    volumeHoraire: 60,
  },
  {
    id: "2",
    module: "Algorithmique",
    moduleCode: "ALG201",
    professor: "Prof. Fatima Alami",
    room: "B201",
    day: "lundi",
    startTime: "10:00",
    endTime: "12:00",
    moduleType: "td",
    color: "bg-green-500",
    credits: 5,
    volumeHoraire: 50,
  },
  {
    id: "3",
    module: "Bases de Données",
    moduleCode: "BD201",
    professor: "Prof. Youssef Idrissi",
    room: "Lab1",
    day: "mardi",
    startTime: "14:00",
    endTime: "17:00",
    moduleType: "tp",
    color: "bg-purple-500",
    volumeHoraire: 50,
    credits: 4,
  },
  {
    id: "4",
    module: "Développement Web",
    moduleCode: "WEB201",
    professor: "Prof. Aicha Bensaid",
    room: "A102",
    day: "mercredi",
    startTime: "09:00",
    endTime: "11:00",
    moduleType: "cours",
    color: "bg-blue-500",
    credits: 4,
    volumeHoraire: 40,
  },
  {
    id: "5",
    module: "Examen Final",
    moduleCode: "EXAM301",
    professor: "Prof. Ahmed Benali",
    room: "A101",
    day: "vendredi",
    startTime: "14:00",
    endTime: "16:00",
    moduleType: "examen",
    color: "bg-red-500",
    credits: 0,
    volumeHoraire: 0,
  },
];

const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
const daysOfWeek = ["lundi", "mardi", "mercredi", "jeudi", "vendredi"];

export default function AssistantSchedulePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<"week" | "day">("week");
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<ScheduleSlot | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dateRange, setDateRange] = useState<{ from: Date | null; to: Date | null }>({
    from: null,
    to: null,
  });

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 5 }, (_, i) => addDays(weekStart, i));

  const filteredSchedules = useMemo(() => {
    let filtered = scheduleData;

    // Filter by date range if set
    if (dateRange.from && dateRange.to) {
      // In a real app, you'd filter by actual dates
      // For now, we'll just return all schedules
      filtered = scheduleData;
    }

    return filtered;
  }, [dateRange]);

  const getSchedulesForDay = (day: string) => {
    return filteredSchedules.filter((schedule) => schedule.day === day);
  };

  const getSchedulesForTimeSlot = (day: string, time: string) => {
    return getSchedulesForDay(day).filter(
      (schedule) => schedule.startTime === time
    );
  };

  const handleSlotClick = (slot: ScheduleSlot) => {
    setSelectedSlot(slot);
    setIsDialogOpen(true);
  };

  const handleExport = () => {
    toast({
      variant: "success",
      title: "Export réussi",
      description: "L'emploi du temps a été exporté en format iCal",
    });
  };

  const nextWeek = () => {
    setCurrentWeek(addDays(currentWeek, 7));
  };

  const prevWeek = () => {
    setCurrentWeek(addDays(currentWeek, -7));
  };

  const getModuleTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      cours: "Cours",
      td: "TD",
      tp: "TP",
      examen: "Examen",
    };
    return labels[type] || type;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.back()}
              className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-base font-semibold text-gray-900">
                Mon Emploi du Temps
              </h1>
              <p className="text-xs text-gray-500">
                {viewMode === "week" ? "Vue hebdomadaire" : "Vue journalière"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <Download className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="px-4 pt-4 space-y-3">
        {/* View Mode Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("week")}
            className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
              viewMode === "week"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            <Grid className="h-4 w-4 inline mr-2" />
            Semaine
          </button>
          <button
            onClick={() => setViewMode("day")}
            className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
              viewMode === "day"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            <List className="h-4 w-4 inline mr-2" />
            Jour
          </button>
        </div>

        {/* Week Navigation */}
        {viewMode === "week" && (
          <div className="flex items-center justify-between bg-white rounded-xl p-2 border border-gray-200">
            <button
              onClick={prevWeek}
              className="p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200"
            >
              <ChevronLeft className="h-5 w-5 text-gray-600" />
            </button>
            <span className="text-sm font-medium text-gray-900">
              Semaine du {format(weekStart, "d MMM", { locale: fr })}
            </span>
            <button
              onClick={nextWeek}
              className="p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200"
            >
              <ChevronRight className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        )}

        {/* Date Range Filter */}
        <div className="bg-white rounded-xl p-3 border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filtrer par date</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Du</label>
              <Input
                type="date"
                onChange={(e) =>
                  setDateRange({
                    ...dateRange,
                    from: e.target.value ? new Date(e.target.value) : null,
                  })
                }
                className="h-9 text-xs"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Au</label>
              <Input
                type="date"
                onChange={(e) =>
                  setDateRange({
                    ...dateRange,
                    to: e.target.value ? new Date(e.target.value) : null,
                  })
                }
                className="h-9 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Schedule View */}
      <div className="px-4 pt-4 pb-6">
        {viewMode === "week" ? (
          /* Week View */
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            {/* Days Header */}
            <div className="border-b border-gray-200 overflow-x-auto">
              <div className="flex min-w-max">
                <div className="w-20 flex-shrink-0 p-3 border-r border-gray-200">
                  <span className="text-xs font-medium text-gray-500">Heure</span>
                </div>
                {weekDays.map((day, index) => {
                  const dayName = daysOfWeek[index];
                  const daySchedules = getSchedulesForDay(dayName);
                  return (
                    <div
                      key={index}
                      className="w-32 flex-shrink-0 p-3 border-r border-gray-200 last:border-0"
                    >
                      <div className="text-xs text-gray-500 mb-1">
                        {format(day, "EEE", { locale: fr })}
                      </div>
                      <div className="text-sm font-semibold text-gray-900">
                        {format(day, "d")}
                      </div>
                      {daySchedules.length > 0 && (
                        <div className="mt-1 text-xs text-blue-600">
                          {daySchedules.length} créneau{daySchedules.length > 1 ? "x" : ""}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Timeline */}
            <div className="divide-y divide-gray-100 max-h-[60vh] overflow-y-auto">
              {timeSlots.map((time) => {
                const nextTimeIndex = timeSlots.indexOf(time) + 1;
                const nextTime =
                  nextTimeIndex < timeSlots.length
                    ? timeSlots[nextTimeIndex]
                    : "18:00";

                return (
                  <div key={time} className="flex min-w-max">
                    <div className="w-20 flex-shrink-0 p-3 border-r border-gray-100">
                      <div className="text-xs font-medium text-gray-600">
                        {time}
                      </div>
                    </div>
                    {weekDays.map((day, dayIndex) => {
                      const dayName = daysOfWeek[dayIndex];
                      const slotSchedules = getSchedulesForTimeSlot(dayName, time);

                      return (
                        <div
                          key={dayIndex}
                          className="w-32 flex-shrink-0 p-2 border-r border-gray-100 last:border-0 min-h-[60px]"
                        >
                          {slotSchedules.length > 0 ? (
                            <div className="space-y-1">
                              {slotSchedules.map((schedule) => (
                                <motion.button
                                  key={schedule.id}
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleSlotClick(schedule)}
                                  className={`w-full ${schedule.color} text-white rounded-lg p-2 text-left shadow-sm hover:shadow-md transition-shadow`}
                                >
                                  <div className="text-xs font-semibold mb-0.5 truncate">
                                    {schedule.moduleCode}
                                  </div>
                                  <div className="text-xs opacity-90 truncate">
                                    {schedule.module}
                                  </div>
                                  <div className="text-xs opacity-75 mt-0.5">
                                    {schedule.room}
                                  </div>
                                </motion.button>
                              ))}
                            </div>
                          ) : (
                            <div className="h-full min-h-[60px]"></div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Day View */
          <div className="space-y-3">
            {/* Day Selector */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {weekDays.map((day, index) => {
                const dayName = daysOfWeek[index];
                const daySchedules = getSchedulesForDay(dayName);
                const isSelected = selectedDay === index;

                return (
                  <motion.button
                    key={index}
                    onClick={() => setSelectedDay(index)}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-shrink-0 px-4 py-3 rounded-xl border-2 transition-all ${
                      isSelected
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="text-xs text-gray-500 mb-1">
                      {format(day, "EEE", { locale: fr })}
                    </div>
                    <div
                      className={`text-sm font-semibold ${
                        isSelected ? "text-blue-600" : "text-gray-900"
                      }`}
                    >
                      {format(day, "d")}
                    </div>
                    {daySchedules.length > 0 && (
                      <div className="mt-1 text-xs text-gray-500">
                        {daySchedules.length} créneau{daySchedules.length > 1 ? "x" : ""}
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Day Schedule */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  {format(weekDays[selectedDay], "EEEE d MMMM", { locale: fr })}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {getSchedulesForDay(daysOfWeek[selectedDay]).length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <CalendarIcon className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm">Aucun créneau prévu ce jour</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {getSchedulesForDay(daysOfWeek[selectedDay])
                      .sort((a, b) => a.startTime.localeCompare(b.startTime))
                      .map((schedule) => (
                        <motion.button
                          key={schedule.id}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleSlotClick(schedule)}
                          className={`w-full ${schedule.color} text-white rounded-xl p-4 text-left shadow-sm hover:shadow-md transition-all`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="text-sm font-semibold mb-1">
                                {schedule.module}
                              </div>
                              <div className="text-xs opacity-90">
                                {schedule.moduleCode} • {getModuleTypeLabel(schedule.moduleType)}
                              </div>
                            </div>
                            <Badge className="bg-white/20 text-white border-0 text-xs">
                              {schedule.startTime} - {schedule.endTime}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-xs opacity-90">
                            <div className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {schedule.professor}
                            </div>
                            <div className="flex items-center gap-1">
                              <Building2 className="h-3 w-3" />
                              {schedule.room}
                            </div>
                          </div>
                        </motion.button>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Module Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          {selectedSlot && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedSlot.module}</DialogTitle>
                <DialogDescription>
                  Détails du créneau
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className={`w-12 h-12 ${selectedSlot.color} rounded-xl flex items-center justify-center`}>
                    <BookOpen className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {selectedSlot.moduleCode}
                    </div>
                    <div className="text-xs text-gray-500">
                      {getModuleTypeLabel(selectedSlot.moduleType)}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Horaires</div>
                      <div className="text-sm font-medium text-gray-900">
                        {selectedSlot.startTime} - {selectedSlot.endTime}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <CalendarIcon className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Jour</div>
                      <div className="text-sm font-medium text-gray-900 capitalize">
                        {selectedSlot.day}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Professeur</div>
                      <div className="text-sm font-medium text-gray-900">
                        {selectedSlot.professor}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Building2 className="h-5 w-5 text-gray-400" />
                    <div>
                      <div className="text-xs text-gray-500">Salle</div>
                      <div className="text-sm font-medium text-gray-900">
                        {selectedSlot.room}
                      </div>
                    </div>
                  </div>

                  {selectedSlot.credits > 0 && (
                    <div className="flex items-center gap-3">
                      <BookOpen className="h-5 w-5 text-gray-400" />
                      <div>
                        <div className="text-xs text-gray-500">Crédits / Volume horaire</div>
                        <div className="text-sm font-medium text-gray-900">
                          {selectedSlot.credits} crédits • {selectedSlot.volumeHoraire}h
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

