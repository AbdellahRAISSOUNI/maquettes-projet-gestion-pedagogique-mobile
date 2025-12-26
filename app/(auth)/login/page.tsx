"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GraduationCap, LogIn, Loader2, Mail, Lock, ChevronLeft } from "lucide-react";

// Simplified schema - only validates format, not actual credentials
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "L'email est requis")
    .email("Format d'email invalide"),
  password: z
    .string()
    .min(1, "Le mot de passe est requis"),
  userType: z.enum(["admin", "professeur_assistant", "professeur_vacataire"]),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      userType: "admin",
    },
  });

  const selectedUserType = watch("userType");

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    setError(null);

    // Fake login - accepts any credentials
    // Just simulate a delay and redirect based on user type
    setTimeout(() => {
      setLoading(false);
      
      // Get the actual userType from form data or selected value
      const userType = data.userType || selectedUserType;
      console.log("Login - userType:", userType, "data.userType:", data.userType);
      
      // Redirect based on user type (any email/password works)
      if (userType === "admin") {
        router.push("/admin");
      } else if (userType === "professeur_assistant") {
        router.push("/assistant");
      } else if (userType === "professeur_vacataire") {
        router.push("/teacher");
      } else {
        // Fallback to admin
        router.push("/admin");
      }
    }, 1000);
  };

  const userTypeOptions = [
    {
      value: "admin",
      label: "Directeur Adjoint",
      emoji: "👔",
    },
    {
      value: "professeur_assistant",
      label: "Professeur Assistant",
      emoji: "👨‍🏫",
    },
    {
      value: "professeur_vacataire",
      label: "Professeur Vacataire",
      emoji: "💼",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Status Bar / Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-4 py-3 flex items-center">
          <button
            onClick={() => router.push("/")}
            className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:bg-gray-200"
          >
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div className="flex-1 text-center pr-10">
            <h1 className="text-base font-semibold text-gray-900">Connexion</h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-lg">
              <GraduationCap className="h-10 w-10 text-white" />
            </div>
          </motion.div>

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              ENSA Tétouan
            </h2>
            <p className="text-sm text-gray-600">
              Connectez-vous à votre compte
            </p>
            <p className="text-xs text-gray-500 mt-2 italic">
              (Mode démo : utilisez n&apos;importe quels identifiants)
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* User Type Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 block">
                Type d&apos;utilisateur
              </label>
              <div className="flex gap-2">
                {userTypeOptions.map((option) => (
                  <motion.button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      const value = option.value as "admin" | "professeur_assistant" | "professeur_vacataire";
                      setValue("userType", value, { shouldValidate: true });
                    }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                      selectedUserType === option.value
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="text-2xl mb-1">{option.emoji}</div>
                    <div className={`text-xs font-medium ${
                      selectedUserType === option.value
                        ? "text-blue-600"
                        : "text-gray-600"
                    }`}>
                      {option.label.split(" ")[0]}
                    </div>
                  </motion.button>
                ))}
              </div>
              {errors.userType && (
                <p className="text-xs text-red-500 mt-1">
                  {errors.userType.message}
                </p>
              )}
              <input type="hidden" {...register("userType")} />
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-700 block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="n'importe quel email"
                  {...register("email")}
                  className={`pl-10 h-12 rounded-xl border-gray-200 bg-white ${
                    errors.email ? "border-red-500" : ""
                  }`}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-gray-700 block">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="n'importe quel mot de passe"
                  {...register("password")}
                  className={`pl-10 h-12 rounded-xl border-gray-200 bg-white ${
                    errors.password ? "border-red-500" : ""
                  }`}
                />
              </div>
              {errors.password && (
                <p className="text-xs text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 text-sm text-red-600 bg-red-50 rounded-xl border border-red-200"
              >
                {error}
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Connexion...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-5 w-5" />
                    Se connecter
                  </>
                )}
              </Button>
            </motion.div>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-gray-500 mt-8">
            © 2024 ENSA Tétouan - Mode Démo
          </p>
        </motion.div>
      </main>
    </div>
  );
}
