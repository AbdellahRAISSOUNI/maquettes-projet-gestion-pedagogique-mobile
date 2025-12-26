/**
 * ENSA-SMS TypeScript Interfaces
 * Based on UML Class Diagram Design
 */

// ==================== User Types ====================

export enum UserRole {
  ADMIN = "admin",
  PROFESSEUR_ASSISTANT = "professeur_assistant",
  PROFESSEUR_VACATAIRE = "professeur_vacataire",
}

export enum UserStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SUSPENDED = "suspended",
}

export interface BaseUser {
  id: string;
  email: string;
  password: string; // Should be hashed in production
  nom: string;
  prenom: string;
  telephone?: string;
  adresse?: string;
  dateCreation: Date;
  dateModification?: Date;
  status: UserStatus;
  role: UserRole;
}

export interface Admin extends BaseUser {
  role: UserRole.ADMIN;
  permissions: string[];
}

export interface ProfesseurAssistant extends BaseUser {
  role: UserRole.PROFESSEUR_ASSISTANT;
  specialite: string;
  modules?: Module[];
  reunions?: Reunion[];
}

export interface ProfesseurVacataire extends BaseUser {
  role: UserRole.PROFESSEUR_VACATAIRE;
  specialite: string;
  contratDebut: Date;
  contratFin: Date;
  modules?: Module[];
  reunions?: Reunion[];
}

export type User = Admin | ProfesseurAssistant | ProfesseurVacataire;

// ==================== Formation Types ====================

export enum FormationType {
  INITIALE = "initiale",
  CONTINUE = "continue",
}

export enum FormationStatus {
  ACTIVE = "active",
  ARCHIVED = "archived",
  PLANNED = "planned",
}

export interface BaseFormation {
  id: string;
  nom: string;
  description?: string;
  duree: number; // in months
  dateDebut: Date;
  dateFin: Date;
  status: FormationStatus;
  dateCreation: Date;
  dateModification?: Date;
}

export interface FormationInitiale extends BaseFormation {
  type: FormationType.INITIALE;
  niveau: string; // e.g., "Licence", "Master"
  modules?: Module[];
}

export interface FormationContinue extends BaseFormation {
  type: FormationType.CONTINUE;
  organisme: string;
  prix: number;
  modules?: Module[];
}

export type Formation = FormationInitiale | FormationContinue;

// ==================== Module ====================

export enum ModuleStatus {
  ACTIF = "actif",
  INACTIF = "inactif",
  EN_PREPARATION = "en_preparation",
}

export interface Module {
  id: string;
  code: string;
  nom: string;
  description?: string;
  volumeHoraire: number; // in hours
  credits: number;
  semestre: number;
  status: ModuleStatus;
  dateCreation: Date;
  dateModification?: Date;
  
  // Relations
  formationId: string;
  formation?: Formation;
  professeurAssistantId?: string;
  professeurAssistant?: ProfesseurAssistant;
  professeurVacataireId?: string;
  professeurVacataire?: ProfesseurVacataire;
  cahierCharges?: CahierCharges;
  emploiDuTemps?: EmploiDuTemps[];
}

// ==================== CahierCharges ====================

export interface CahierCharges {
  id: string;
  objectifs: string;
  contenus: string;
  competences: string[];
  evaluation: string;
  ressources: string[];
  bibliographie?: string[];
  dateCreation: Date;
  dateModification?: Date;
  version: number;
  
  // Relations
  moduleId: string;
  module?: Module;
  auteurId: string;
  auteur?: User;
}

// ==================== EmploiDuTemps ====================

export enum JourSemaine {
  LUNDI = "lundi",
  MARDI = "mardi",
  MERCREDI = "mercredi",
  JEUDI = "jeudi",
  VENDREDI = "vendredi",
  SAMEDI = "samedi",
  DIMANCHE = "dimanche",
}

export enum TypeSeance {
  COURS = "cours",
  TD = "td", // Travaux Dirigés
  TP = "tp", // Travaux Pratiques
  EXAMEN = "examen",
  REUNION = "reunion",
}

export interface EmploiDuTemps {
  id: string;
  jour: JourSemaine;
  heureDebut: string; // Format: "HH:mm"
  heureFin: string; // Format: "HH:mm"
  typeSeance: TypeSeance;
  salle?: string;
  description?: string;
  dateCreation: Date;
  dateModification?: Date;
  
  // Relations
  moduleId: string;
  module?: Module;
  professeurId: string;
  professeur?: User;
}

// ==================== Reunion ====================

export enum ReunionType {
  PEDAGOGIQUE = "pedagogique",
  ADMINISTRATIVE = "administrative",
  COORDINATION = "coordination",
  URGENTE = "urgente",
}

export enum ReunionStatus {
  PLANIFIEE = "planifiee",
  EN_COURS = "en_cours",
  TERMINEE = "terminee",
  ANNULEE = "annulee",
}

export interface Reunion {
  id: string;
  titre: string;
  description?: string;
  type: ReunionType;
  date: Date;
  heureDebut: string; // Format: "HH:mm"
  heureFin: string; // Format: "HH:mm"
  lieu: string;
  ordreDuJour: string[];
  compteRendu?: string;
  status: ReunionStatus;
  dateCreation: Date;
  dateModification?: Date;
  
  // Relations
  organisateurId: string;
  organisateur?: User;
  participants?: User[];
  participantIds?: string[];
}

// ==================== API Response Types ====================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ==================== Auth Types ====================

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface Session {
  user: User;
  token: string;
  expiresAt: Date;
}

// ==================== Dashboard Types ====================

export interface DashboardStats {
  totalFormations: number;
  totalModules: number;
  totalUsers: number;
  totalReunions: number;
  reunionsAujourdhui: number;
  modulesActifs: number;
}

