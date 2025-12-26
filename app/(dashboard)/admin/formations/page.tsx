"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  ChevronDown,
  ChevronUp,
  BookOpen,
  GraduationCap,
} from "lucide-react";

interface Module {
  id: string;
  code: string;
  nom: string;
  credits: number;
  volumeHoraire: number;
  semestre: number;
}

interface FormationSection {
  id: string;
  nom: string;
  modules: Module[];
}

// Mock data
const formationInitialeData: Record<string, FormationSection> = {
  cyclePreparatoire: {
    id: "cyclePreparatoire",
    nom: "Cycle Préparatoire",
    modules: [
      { id: "1", code: "MATH101", nom: "Mathématiques Fondamentales", credits: 6, volumeHoraire: 60, semestre: 1 },
      { id: "2", code: "PHYS101", nom: "Physique Générale", credits: 5, volumeHoraire: 50, semestre: 1 },
      { id: "3", code: "INFO101", nom: "Introduction à l'Informatique", credits: 4, volumeHoraire: 40, semestre: 2 },
    ],
  },
  cycleIngenieur: {
    id: "cycleIngenieur",
    nom: "Cycle Ingénieur",
    modules: [
      { id: "4", code: "ALG201", nom: "Algorithmique Avancée", credits: 6, volumeHoraire: 60, semestre: 3 },
      { id: "5", code: "BD201", nom: "Bases de Données", credits: 5, volumeHoraire: 50, semestre: 3 },
      { id: "6", code: "WEB201", nom: "Développement Web", credits: 4, volumeHoraire: 40, semestre: 4 },
    ],
  },
  master: {
    id: "master",
    nom: "Master",
    modules: [
      { id: "7", code: "IA301", nom: "Intelligence Artificielle", credits: 6, volumeHoraire: 60, semestre: 5 },
      { id: "8", code: "SEC301", nom: "Sécurité Informatique", credits: 5, volumeHoraire: 50, semestre: 5 },
    ],
  },
};

const formationContinueData: Record<string, FormationSection> = {
  dca: {
    id: "dca",
    nom: "DCA",
    modules: [
      { id: "9", code: "DCA101", nom: "Gestion de Projet", credits: 4, volumeHoraire: 40, semestre: 1 },
      { id: "10", code: "DCA102", nom: "Management", credits: 3, volumeHoraire: 30, semestre: 1 },
    ],
  },
  dcess: {
    id: "dcess",
    nom: "DCESS",
    modules: [
      { id: "11", code: "DCESS101", nom: "Stratégie d'Entreprise", credits: 5, volumeHoraire: 50, semestre: 1 },
      { id: "12", code: "DCESS102", nom: "Innovation", credits: 4, volumeHoraire: 40, semestre: 2 },
    ],
  },
};

export default function FormationsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [formationType, setFormationType] = useState<"initiale" | "continue">("initiale");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [moduleToDelete, setModuleToDelete] = useState<Module | null>(null);
  const [swipedId, setSwipedId] = useState<string | null>(null);

  const currentData = formationType === "initiale" ? formationInitialeData : formationContinueData;

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  const filteredData = useMemo(() => {
    if (!searchQuery) return currentData;

    const query = searchQuery.toLowerCase();
    const filtered: Record<string, FormationSection> = {};

    Object.entries(currentData).forEach(([key, section]) => {
      const filteredModules = section.modules.filter(
        (module) =>
          module.code.toLowerCase().includes(query) ||
          module.nom.toLowerCase().includes(query)
      );

      if (filteredModules.length > 0 || section.nom.toLowerCase().includes(query)) {
        filtered[key] = {
          ...section,
          modules: filteredModules,
        };
      }
    });

    return filtered;
  }, [searchQuery, currentData]);

  const handleAddModule = (sectionId: string) => {
    setSelectedModule(null);
    setIsSheetOpen(true);
  };

  const handleEditModule = (module: Module) => {
    setSelectedModule(module);
    setIsSheetOpen(true);
  };

  const handleDeleteModule = (module: Module) => {
    setModuleToDelete(module);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (moduleToDelete) {
      toast({
        variant: "success",
        title: "Module supprimé",
        description: `Le module ${moduleToDelete.nom} a été supprimé avec succès`,
      });
      setModuleToDelete(null);
      setIsDeleteDialogOpen(false);
    }
  };

  const handleSaveModule = () => {
    if (selectedModule) {
      toast({
        variant: "success",
        title: "Module modifié",
        description: `Le module ${selectedModule.nom} a été modifié avec succès`,
      });
    } else {
      toast({
        variant: "success",
        title: "Module ajouté",
        description: "Le nouveau module a été ajouté avec succès",
      });
    }
    setIsSheetOpen(false);
    setSelectedModule(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center">
          <button
            onClick={() => router.back()}
            className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div className="flex-1 text-center pr-10">
            <h1 className="text-base font-semibold text-gray-900">
              Gestion des Formations
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 pt-6">
        {/* Formation Type Toggle */}
        <div className="mb-6">
          <div className="bg-white rounded-2xl p-1 border border-gray-200 flex">
            <button
              onClick={() => setFormationType("initiale")}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                formationType === "initiale"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Formation Initiale
            </button>
            <button
              onClick={() => setFormationType("continue")}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                formationType === "continue"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Formation Continue
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Rechercher un module..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 rounded-xl border-gray-200 bg-white"
            />
          </div>
        </div>

        {/* Formation Initiale Tabs */}
        {formationType === "initiale" ? (
          <Tabs defaultValue="cyclePreparatoire" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3 bg-white rounded-xl p-1">
              <TabsTrigger value="cyclePreparatoire" className="text-xs">
                Préparatoire
              </TabsTrigger>
              <TabsTrigger value="cycleIngenieur" className="text-xs">
                Ingénieur
              </TabsTrigger>
              <TabsTrigger value="master" className="text-xs">
                Master
              </TabsTrigger>
            </TabsList>

            {Object.entries(filteredData).map(([key, section]) => (
              <TabsContent key={key} value={key} className="space-y-3">
                {/* Section Header */}
                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                  <div className="w-full p-4 flex items-center justify-between">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="flex-1 flex items-center gap-3 hover:bg-gray-50 active:bg-gray-100 rounded-lg p-2 -m-2"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                        <GraduationCap className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-sm font-semibold text-gray-900">
                          {section.nom}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {section.modules.length} module(s)
                        </p>
                      </div>
                      {expandedSections.has(section.id) ? (
                        <ChevronUp className="h-5 w-5 text-gray-400 ml-auto" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400 ml-auto" />
                      )}
                    </button>
                    <div className="flex items-center gap-2 ml-2">
                      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                        <SheetTrigger asChild>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddModule(section.id);
                            }}
                            className="p-2 rounded-lg hover:bg-blue-50 active:bg-blue-100"
                          >
                            <Plus className="h-4 w-4 text-blue-600" />
                          </button>
                        </SheetTrigger>
                      </Sheet>
                    </div>
                  </div>

                  {/* Modules List */}
                  <AnimatePresence>
                    {expandedSections.has(section.id) && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-gray-200"
                      >
                        {section.modules.length === 0 ? (
                          <div className="p-8 text-center text-gray-500">
                            <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                            <p className="text-sm">Aucun module trouvé</p>
                          </div>
                        ) : (
                          section.modules.map((module, index) => (
                            <motion.div
                              key={module.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: 20 }}
                              transition={{ delay: index * 0.05 }}
                              drag="x"
                              dragConstraints={{ left: -100, right: 0 }}
                              onDragEnd={(_, info) => {
                                if (Math.abs(info.offset.x) > 50) {
                                  setSwipedId(module.id);
                                  setTimeout(() => setSwipedId(null), 300);
                                }
                              }}
                              className={`flex items-center gap-3 p-4 border-b border-gray-100 last:border-0 active:bg-gray-50 ${
                                swipedId === module.id ? "bg-red-50" : ""
                              }`}
                            >
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-xs font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                                    {module.code}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    {module.credits} crédits
                                  </span>
                                </div>
                                <h4 className="text-sm font-medium text-gray-900 mb-1">
                                  {module.nom}
                                </h4>
                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                  <span>{module.volumeHoraire}h</span>
                                  <span>•</span>
                                  <span>S{module.semestre}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleEditModule(module)}
                                  className="p-2 rounded-lg hover:bg-blue-50 active:bg-blue-100"
                                >
                                  <Edit className="h-4 w-4 text-blue-600" />
                                </button>
                                <button
                                  onClick={() => handleDeleteModule(module)}
                                  className="p-2 rounded-lg hover:bg-red-50 active:bg-red-100"
                                >
                                  <Trash2 className="h-4 w-4 text-red-600" />
                                </button>
                              </div>
                            </motion.div>
                          ))
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        ) : (
          /* Formation Continue Sections */
          <div className="space-y-3">
            {Object.entries(filteredData).map(([key, section]) => (
              <div key={key} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full p-4 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                      <GraduationCap className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {section.nom}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {section.modules.length} module(s)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                      <SheetTrigger asChild>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddModule(section.id);
                          }}
                          className="p-2 rounded-lg hover:bg-green-50 active:bg-green-100"
                        >
                          <Plus className="h-4 w-4 text-green-600" />
                        </button>
                      </SheetTrigger>
                    </Sheet>
                    {expandedSections.has(section.id) ? (
                      <ChevronUp className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {expandedSections.has(section.id) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-gray-200"
                    >
                      {section.modules.map((module, index) => (
                        <motion.div
                          key={module.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center gap-3 p-4 border-b border-gray-100 last:border-0 active:bg-gray-50"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-mono text-green-600 bg-green-50 px-2 py-0.5 rounded">
                                {module.code}
                              </span>
                              <span className="text-xs text-gray-500">
                                {module.credits} crédits
                              </span>
                            </div>
                            <h4 className="text-sm font-medium text-gray-900 mb-1">
                              {module.nom}
                            </h4>
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                              <span>{module.volumeHoraire}h</span>
                              <span>•</span>
                              <span>S{module.semestre}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => handleEditModule(module)}
                              className="p-2 rounded-lg hover:bg-green-50 active:bg-green-100"
                            >
                              <Edit className="h-4 w-4 text-green-600" />
                            </button>
                            <button
                              onClick={() => handleDeleteModule(module)}
                              className="p-2 rounded-lg hover:bg-red-50 active:bg-red-100"
                            >
                              <Trash2 className="h-4 w-4 text-red-600" />
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add/Edit Module Sheet */}
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetHeader>
            <SheetTitle>
              {selectedModule ? "Modifier le module" : "Ajouter un module"}
            </SheetTitle>
            <SheetDescription>
              {selectedModule
                ? "Modifiez les informations du module"
                : "Remplissez les informations pour ajouter un nouveau module"}
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Code du module
              </label>
              <Input
                defaultValue={selectedModule?.code}
                placeholder="Ex: MATH101"
                className="rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Nom du module
              </label>
              <Input
                defaultValue={selectedModule?.nom}
                placeholder="Ex: Mathématiques Fondamentales"
                className="rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Crédits
                </label>
                <Input
                  type="number"
                  defaultValue={selectedModule?.credits}
                  placeholder="6"
                  className="rounded-xl"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Volume horaire
                </label>
                <Input
                  type="number"
                  defaultValue={selectedModule?.volumeHoraire}
                  placeholder="60"
                  className="rounded-xl"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Semestre
              </label>
              <Input
                type="number"
                defaultValue={selectedModule?.semestre}
                placeholder="1"
                className="rounded-xl"
              />
            </div>
            <Button
              onClick={handleSaveModule}
              className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl"
            >
              {selectedModule ? "Modifier" : "Ajouter"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Supprimer le module</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer le module{" "}
              <strong>{moduleToDelete?.nom}</strong> ? Cette action est
              irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
              className="w-full sm:w-auto"
            >
              Annuler
            </Button>
            <Button
              onClick={confirmDelete}
              className="w-full sm:w-auto bg-red-600 hover:bg-red-700"
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

