"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Calendar,
  Clock,
  Search,
  User,
  ChevronLeft,
  CheckCircle2,
  Loader2,
  Users,
  Home,
  GraduationCap,
  Bell,
  Settings,
  LogOut,
} from "lucide-react";
import { BottomNav } from "@/components/layouts/bottom-nav";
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

// Mock professor data
const professors = [
  { id: "1", name: "Prof. Ahmed Benali", email: "a.benali@ensa.ma", role: "Assistant", avatar: "AB" },
  { id: "2", name: "Prof. Fatima Alami", email: "f.alami@ensa.ma", role: "Assistant", avatar: "FA" },
  { id: "3", name: "Prof. Youssef Idrissi", email: "y.idrissi@ensa.ma", role: "Vacataire", avatar: "YI" },
  { id: "4", name: "Prof. Aicha Bensaid", email: "a.bensaid@ensa.ma", role: "Assistant", avatar: "AB" },
  { id: "5", name: "Prof. Mohamed Tazi", email: "m.tazi@ensa.ma", role: "Vacataire", avatar: "MT" },
  { id: "6", name: "Prof. Khadija Amrani", email: "k.amrani@ensa.ma", role: "Assistant", avatar: "KA" },
  { id: "7", name: "Prof. Hassan El Fassi", email: "h.elfassi@ensa.ma", role: "Vacataire", avatar: "HE" },
  { id: "8", name: "Prof. Salma Berrada", email: "s.berrada@ensa.ma", role: "Assistant", avatar: "SB" },
];

export default function MeetingPlanningPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProfessors, setSelectedProfessors] = useState<string[]>([]);
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingTime, setMeetingTime] = useState("");
  const [agenda, setAgenda] = useState("");
  const [loading, setLoading] = useState(false);
  const [swipedId, setSwipedId] = useState<string | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Accueil", route: "/admin" },
    { icon: Calendar, label: "Réunions", route: "/admin/meetings" },
    { icon: GraduationCap, label: "Formations", route: "/admin/formations" },
    { icon: Clock, label: "Planning", route: "/admin/schedule" },
  ];

  // Filter professors based on search
  const filteredProfessors = useMemo(() => {
    if (!searchQuery) return professors;
    const query = searchQuery.toLowerCase();
    return professors.filter(
      (prof) =>
        prof.name.toLowerCase().includes(query) ||
        prof.email.toLowerCase().includes(query) ||
        prof.role.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const toggleProfessor = (id: string) => {
    setSelectedProfessors((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedProfessors.length === filteredProfessors.length) {
      setSelectedProfessors([]);
    } else {
      setSelectedProfessors(filteredProfessors.map((p) => p.id));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!meetingDate || !meetingTime) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez sélectionner une date et une heure",
      });
      return;
    }

    if (selectedProfessors.length === 0) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez sélectionner au moins un professeur",
      });
      return;
    }

    if (!agenda.trim()) {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Veuillez saisir l'ordre du jour",
      });
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast({
        variant: "success",
        title: "Réunion planifiée !",
        description: `La réunion a été planifiée avec ${selectedProfessors.length} participant(s)`,
      });
      
      // Reset form
      setSelectedProfessors([]);
      setMeetingDate("");
      setMeetingTime("");
      setAgenda("");
      
      // Navigate back after 2 seconds
      setTimeout(() => {
        router.push("/admin");
      }, 2000);
    }, 1500);
  };

  // Get today's date in YYYY-MM-DD format
  const today = new Date().toISOString().split("T")[0];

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
                Planifier une réunion
              </h1>
              <p className="text-xs text-gray-500">Sélectionnez les participants</p>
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
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date and Time Picker */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Date de la réunion
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  min={today}
                  className="pl-10 h-12 rounded-xl border-gray-200 bg-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Heure de la réunion
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="time"
                  value={meetingTime}
                  onChange={(e) => setMeetingTime(e.target.value)}
                  className="pl-10 h-12 rounded-xl border-gray-200 bg-white"
                  required
                />
              </div>
            </div>
          </div>

          {/* Agenda Textarea */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Ordre du jour
            </label>
            <Textarea
              value={agenda}
              onChange={(e) => setAgenda(e.target.value)}
              placeholder="Décrivez les points à aborder lors de la réunion..."
              className="min-h-[120px] rounded-xl border-gray-200 bg-white"
              required
            />
          </div>

          {/* Professors Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-gray-700">
                Sélectionner les participants
              </label>
              <button
                type="button"
                onClick={toggleSelectAll}
                className="text-sm text-blue-600 font-medium"
              >
                {selectedProfessors.length === filteredProfessors.length
                  ? "Tout désélectionner"
                  : "Tout sélectionner"}
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher un professeur..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 rounded-xl border-gray-200 bg-white"
              />
            </div>

            {/* Professors List */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <AnimatePresence>
                {filteredProfessors.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <Users className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm">Aucun professeur trouvé</p>
                  </div>
                ) : (
                  filteredProfessors.map((professor, index) => {
                    const isSelected = selectedProfessors.includes(professor.id);
                    return (
                      <motion.div
                        key={professor.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        onDragEnd={(_, info) => {
                          if (Math.abs(info.offset.x) > 100) {
                            setSwipedId(professor.id);
                            setTimeout(() => setSwipedId(null), 300);
                            toggleProfessor(professor.id);
                          }
                        }}
                        className={`flex items-center gap-3 p-4 border-b border-gray-100 last:border-0 active:bg-gray-50 transition-colors ${
                          isSelected ? "bg-blue-50" : ""
                        } ${swipedId === professor.id ? "bg-green-50" : ""}`}
                      >
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={() => toggleProfessor(professor.id)}
                          className="flex-shrink-0"
                        />
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-sm font-semibold">
                            {professor.avatar}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 truncate">
                            {professor.name}
                          </div>
                          <div className="text-xs text-gray-500 truncate">
                            {professor.email}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full ${
                                professor.role === "Assistant"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-purple-100 text-purple-700"
                              }`}
                            >
                              {professor.role}
                            </span>
                          </div>
                        </div>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="text-blue-600"
                          >
                            <CheckCircle2 className="h-5 w-5" />
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>

            {selectedProfessors.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-sm text-gray-600 text-center"
              >
                {selectedProfessors.length} professeur(s) sélectionné(s)
              </motion.div>
            )}
          </div>

          {/* Submit Button */}
          <div className="pb-6">
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Planification en cours...
                  </>
                ) : (
                  <>
                    <Calendar className="mr-2 h-5 w-5" />
                    Planifier la réunion
                  </>
                )}
              </Button>
            </motion.div>
          </div>
        </form>
      </main>

      {/* Bottom Navigation */}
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

