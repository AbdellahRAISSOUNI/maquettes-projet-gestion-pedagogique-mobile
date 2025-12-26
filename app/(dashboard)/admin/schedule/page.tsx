"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Download,
  AlertTriangle,
  Clock,
  User,
  BookOpen,
  Building2,
  Edit,
  Trash2,
  FileDown,
} from "lucide-react";
import { format, addDays, startOfWeek } from "date-fns";
import { fr } from "date-fns/locale/fr";

interface TimeSlot {
  id: string;
  professor: string;
  professorId: string;
  module: string;
  moduleId: string;
  room: string;
  day: string; // "lundi", "mardi", etc.
  startTime: string; // "08:00"
  endTime: string; // "10:00"
  moduleType: "cours" | "td" | "tp" | "examen";
  color: string;
}

// Mock data
const professors = [
  { id: "1", name: "Prof. Ahmed Benali" },
  { id: "2", name: "Prof. Fatima Alami" },
  { id: "3", name: "Prof. Youssef Idrissi" },
  { id: "4", name: "Prof. Aicha Bensaid" },
];

const modules = [
  { id: "1", name: "Mathématiques Avancées", type: "cours" as const },
  { id: "2", name: "Algorithmique", type: "td" as const },
  { id: "3", name: "Bases de Données", type: "tp" as const },
  { id: "4", name: "Examen Final", type: "examen" as const },
];

const rooms = ["A101", "A102", "B201", "B202", "Lab1", "Lab2"];

const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

const daysOfWeek = ["lundi", "mardi", "mercredi", "jeudi", "vendredi"];

const moduleTypeColors: Record<string, string> = {
  cours: "bg-blue-500",
  td: "bg-green-500",
  tp: "bg-purple-500",
  examen: "bg-red-500",
};

export default function SchedulePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDay, setSelectedDay] = useState(0); // 0 = Monday
  const [schedules, setSchedules] = useState<TimeSlot[]>([
    {
      id: "1",
      professor: "Prof. Ahmed Benali",
      professorId: "1",
      module: "Mathématiques Avancées",
      moduleId: "1",
      room: "A101",
      day: "lundi",
      startTime: "08:00",
      endTime: "10:00",
      moduleType: "cours",
      color: "bg-blue-500",
    },
    {
      id: "2",
      professor: "Prof. Fatima Alami",
      professorId: "2",
      module: "Algorithmique",
      moduleId: "2",
      room: "B201",
      day: "lundi",
      startTime: "10:00",
      endTime: "12:00",
      moduleType: "td",
      color: "bg-green-500",
    },
  ]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<TimeSlot | null>(null);
  const [formData, setFormData] = useState({
    professor: "",
    module: "",
    room: "",
    day: "lundi",
    startTime: "08:00",
    endTime: "10:00",
  });

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 5 }, (_, i) => addDays(weekStart, i));

  const filteredSchedules = useMemo(() => {
    if (!searchQuery) return schedules;
    const query = searchQuery.toLowerCase();
    return schedules.filter(
      (schedule) =>
        schedule.professor.toLowerCase().includes(query) ||
        schedule.module.toLowerCase().includes(query)
    );
  }, [searchQuery, schedules]);

  const getSchedulesForDay = (day: string) => {
    return filteredSchedules.filter((schedule) => schedule.day === day);
  };

  const getSchedulesForTimeSlot = (day: string, time: string) => {
    return getSchedulesForDay(day).filter(
      (schedule) => schedule.startTime === time
    );
  };

  const detectConflicts = (newSlot: Partial<TimeSlot>) => {
    const conflicts: string[] = [];
    
    schedules.forEach((existing) => {
      if (existing.id === newSlot.id) return;
      
      // Same day and time conflict
      if (
        existing.day === newSlot.day &&
        existing.startTime === newSlot.startTime
      ) {
        // Same professor
        if (existing.professorId === newSlot.professorId) {
          conflicts.push(
            `Conflit: ${existing.professor} a déjà un cours à cette heure`
          );
        }
        // Same room
        if (existing.room === newSlot.room) {
          conflicts.push(
            `Conflit: La salle ${existing.room} est déjà occupée`
          );
        }
      }
    });

    return conflicts;
  };

  const handleOpenDialog = (slot?: TimeSlot) => {
    if (slot) {
      setEditingSlot(slot);
      setFormData({
        professor: slot.professorId,
        module: slot.moduleId,
        room: slot.room,
        day: slot.day,
        startTime: slot.startTime,
        endTime: slot.endTime,
      });
    } else {
      setEditingSlot(null);
      setFormData({
        professor: "",
        module: "",
        room: "",
        day: daysOfWeek[selectedDay],
        startTime: "08:00",
        endTime: "10:00",
      });
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    const selectedModule = modules.find((m) => m.id === formData.module);
    const selectedProfessor = professors.find((p) => p.id === formData.professor);

    if (!selectedModule || !selectedProfessor) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez remplir tous les champs",
      });
      return;
    }

    const newSlot: Partial<TimeSlot> = {
      professor: selectedProfessor.name,
      professorId: formData.professor,
      module: selectedModule.name,
      moduleId: formData.module,
      room: formData.room,
      day: formData.day,
      startTime: formData.startTime,
      endTime: formData.endTime,
      moduleType: selectedModule.type,
      color: moduleTypeColors[selectedModule.type],
    };

    const conflicts = detectConflicts(editingSlot ? { ...newSlot, id: editingSlot.id } : newSlot);

    if (conflicts.length > 0) {
      toast({
        variant: "destructive",
        title: "Conflits détectés",
        description: conflicts.join(", "),
      });
      return;
    }

    if (editingSlot) {
      setSchedules(
        schedules.map((s) =>
          s.id === editingSlot.id ? { ...s, ...newSlot, id: editingSlot.id } : s
        )
      );
      toast({
        variant: "success",
        title: "Créneau modifié",
        description: "Le créneau a été modifié avec succès",
      });
    } else {
      const newId = Math.random().toString(36).substring(7);
      setSchedules([...schedules, { ...newSlot, id: newId } as TimeSlot]);
      toast({
        variant: "success",
        title: "Créneau ajouté",
        description: "Le nouveau créneau a été ajouté avec succès",
      });
    }

    setIsDialogOpen(false);
    setEditingSlot(null);
  };

  const handleDelete = (id: string) => {
    setSchedules(schedules.filter((s) => s.id !== id));
    toast({
      variant: "success",
      title: "Créneau supprimé",
      description: "Le créneau a été supprimé avec succès",
    });
  };

  const handleExport = (format: "pdf" | "excel") => {
    toast({
      variant: "success",
      title: "Export réussi",
      description: `L'emploi du temps a été exporté en ${format.toUpperCase()}`,
    });
  };

  const nextWeek = () => {
    setCurrentWeek(addDays(currentWeek, 7));
  };

  const prevWeek = () => {
    setCurrentWeek(addDays(currentWeek, -7));
  };

  const handleDaySwipe = (direction: "left" | "right") => {
    if (direction === "left" && selectedDay < 4) {
      setSelectedDay(selectedDay + 1);
    } else if (direction === "right" && selectedDay > 0) {
      setSelectedDay(selectedDay - 1);
    }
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
                Emploi du Temps
              </h1>
              <p className="text-xs text-gray-500">
                {format(weekStart, "d MMM", { locale: fr })} -{" "}
                {format(addDays(weekStart, 4), "d MMM yyyy", { locale: fr })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleExport("pdf")}
              className="p-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
            >
              <FileDown className="h-5 w-5 text-gray-600" />
            </button>
            <button
              onClick={() => handleOpenDialog()}
              className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Search and Week Navigation */}
      <div className="px-4 pt-4 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Rechercher par professeur ou module..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 rounded-xl border-gray-200 bg-white"
          />
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between bg-white rounded-xl p-2">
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
      </div>

      {/* Swipeable Days */}
      <div className="px-4 pt-4 overflow-x-auto">
        <div className="flex gap-2 min-w-max">
          {weekDays.map((day, index) => {
            const dayName = daysOfWeek[index];
            const isSelected = selectedDay === index;
            const daySchedules = getSchedulesForDay(dayName);
            const hasConflicts = daySchedules.some((s) =>
              detectConflicts(s).length > 0
            );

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
                  <div className="mt-1 flex items-center gap-1">
                    <Badge
                      variant="secondary"
                      className="text-xs px-1.5 py-0 h-5"
                    >
                      {daySchedules.length}
                    </Badge>
                    {hasConflicts && (
                      <AlertTriangle className="h-3 w-3 text-red-500" />
                    )}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div className="px-4 pt-6 pb-6">
        <motion.div
          drag="x"
          dragConstraints={{ left: -200, right: 200 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 50) {
              handleDaySwipe(info.offset.x > 0 ? "right" : "left");
            }
          }}
          className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
        >
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900">
              {format(weekDays[selectedDay], "EEEE d MMMM", { locale: fr })}
            </h3>
          </div>

          <div className="divide-y divide-gray-100 max-h-[60vh] overflow-y-auto">
            {timeSlots.map((time) => {
              const slotSchedules = getSchedulesForTimeSlot(
                daysOfWeek[selectedDay],
                time
              );
              const nextTimeIndex = timeSlots.indexOf(time) + 1;
              const nextTime =
                nextTimeIndex < timeSlots.length
                  ? timeSlots[nextTimeIndex]
                  : "18:00";

              return (
                <div key={time} className="relative">
                  <div className="flex">
                    <div className="w-20 flex-shrink-0 p-3 border-r border-gray-100">
                      <div className="text-xs font-medium text-gray-600">
                        {time}
                      </div>
                    </div>
                    <div className="flex-1 p-3 min-h-[60px]">
                      {slotSchedules.length > 0 ? (
                        <div className="space-y-2">
                          {slotSchedules.map((schedule) => (
                            <motion.div
                              key={schedule.id}
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`${schedule.color} text-white rounded-lg p-3 shadow-sm`}
                            >
                              <div className="flex items-start justify-between mb-1">
                                <div className="flex-1">
                                  <div className="text-sm font-semibold mb-1">
                                    {schedule.module}
                                  </div>
                                  <div className="text-xs opacity-90 space-y-0.5">
                                    <div className="flex items-center gap-1">
                                      <User className="h-3 w-3" />
                                      {schedule.professor}
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Building2 className="h-3 w-3" />
                                      {schedule.room}
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {schedule.startTime} - {schedule.endTime}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 ml-2">
                                  <button
                                    onClick={() => handleOpenDialog(schedule)}
                                    className="p-1 rounded hover:bg-white/20"
                                  >
                                    <Edit className="h-3 w-3" />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(schedule.id)}
                                    className="p-1 rounded hover:bg-white/20"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                              <Badge
                                variant="secondary"
                                className="text-xs bg-white/20 text-white border-0"
                              >
                                {schedule.moduleType.toUpperCase()}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <button
                          onClick={() => handleOpenDialog()}
                          className="w-full h-full min-h-[60px] flex items-center justify-center text-gray-400 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          <Plus className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingSlot ? "Modifier le créneau" : "Ajouter un créneau"}
            </DialogTitle>
            <DialogDescription>
              Remplissez les informations pour {editingSlot ? "modifier" : "ajouter"} le créneau
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Professeur
              </label>
              <Select
                value={formData.professor}
                onValueChange={(value) =>
                  setFormData({ ...formData, professor: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un professeur" />
                </SelectTrigger>
                <SelectContent>
                  {professors.map((prof) => (
                    <SelectItem key={prof.id} value={prof.id}>
                      {prof.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Module
              </label>
              <Select
                value={formData.module}
                onValueChange={(value) =>
                  setFormData({ ...formData, module: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un module" />
                </SelectTrigger>
                <SelectContent>
                  {modules.map((module) => (
                    <SelectItem key={module.id} value={module.id}>
                      {module.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Salle
              </label>
              <Select
                value={formData.room}
                onValueChange={(value) =>
                  setFormData({ ...formData, room: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une salle" />
                </SelectTrigger>
                <SelectContent>
                  {rooms.map((room) => (
                    <SelectItem key={room} value={room}>
                      {room}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Jour
              </label>
              <Select
                value={formData.day}
                onValueChange={(value) =>
                  setFormData({ ...formData, day: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {daysOfWeek.map((day) => (
                    <SelectItem key={day} value={day}>
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Heure début
                </label>
                <Select
                  value={formData.startTime}
                  onValueChange={(value) =>
                    setFormData({ ...formData, startTime: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Heure fin
                </label>
                <Select
                  value={formData.endTime}
                  onValueChange={(value) =>
                    setFormData({ ...formData, endTime: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => {
                      const startIndex = timeSlots.indexOf(formData.startTime);
                      const timeIndex = timeSlots.indexOf(time);
                      if (timeIndex <= startIndex) return null;
                      return (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2 mt-6">
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="w-full sm:w-auto"
            >
              Annuler
            </Button>
            <Button
              onClick={handleSave}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
            >
              {editingSlot ? "Modifier" : "Ajouter"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

