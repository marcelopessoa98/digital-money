"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import {
  CurrencyDollarIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  EyeSlashIcon,
  LockKeyIcon,
} from "@phosphor-icons/react";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import instance from "@/lib/api";
import ThemeProvider, { ThemeContext } from "@/context/theme";
import { Switch } from "antd";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "E-mail é obrigatório")
    .pipe(z.email("Informe um e-mail válido")),
  password: z
    .string()
    .min(1, "Senha é obrigatória")
    .min(6, "A senha deve ter no mínimo 6 caracteres"),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const onChange = (checked) => {
    console.log(`switch to ${checked}`);
  };

  const { theme, toggleTheme } = useContext(ThemeContext);

  console.log(theme);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  async function onSubmit(data) {
    const users = await instance({
      url: "users",
      method: "GET",
    });

    console.log(users.data, data);

    return;

    redirect("/dashboard");
  }

  return (
    <div
      className={
        "min-h-screen transition-all duration-300 " +
        (theme == "dark" ? "bg-black" : "bg-background")
      }
    >
      {/* Header */}
      <header className="bg-purple">
        <div className="max-w-280 mx-auto pt-8 px-4 pb-48 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-light flex items-center justify-center text-white font-bold text-xl">
              <CurrencyDollarIcon size={24} />
            </div>
            <span className="text-white text-2xl font-semibold">
              Digital Money
            </span>
          </div>

          <Switch defaultChecked onChange={toggleTheme} />
        </div>
      </header>

      <main className="w-full h-full flex justify-center items-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-96 bg-white -mt-40 drop-shadow-2xl rounded p-8 space-y-6"
        >
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold text-text-title">
              Acesse sua conta
            </h1>
            <p className="text-text-body">
              Gerencie suas finanças com o Digital Money.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div
                className={`flex items-center gap-3 bg-input-bg outline rounded p-4 ${
                  errors.email ? "outline-red-500" : "outline-input-border"
                }`}
              >
                <EnvelopeSimpleIcon size={24} color="#969CB3" />
                <input
                  {...register("email")}
                  className="w-full outline-0"
                  type="email"
                  id="email"
                  placeholder="E-mail"
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
              </div>
              {errors.email && (
                <p
                  id="email-error"
                  role="alert"
                  className="text-red-500 text-sm mt-1"
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <div
                className={`flex items-center gap-3 bg-input-bg outline rounded p-4 ${
                  errors.password ? "outline-red-500" : "outline-input-border"
                }`}
              >
                <LockKeyIcon color="#969CB3" size={24} />
                <input
                  {...register("password")}
                  className="w-full outline-0"
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Senha"
                  aria-invalid={errors.password ? "true" : "false"}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-text-body cursor-pointer"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? (
                    <EyeSlashIcon size={24} />
                  ) : (
                    <EyeIcon size={24} />
                  )}
                </button>
              </div>
              {errors.password && (
                <p
                  id="password-error"
                  role="alert"
                  className="text-red-500 text-sm mt-1"
                >
                  {errors.password.message}
                </p>
              )}
              <div className="flex justify-end mt-2">
                <Link
                  href="/forgot-password"
                  className="text-text-body text-sm hover:underline"
                >
                  Esqueceu a senha?
                </Link>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green hover:bg-green-light transition-colors text-white font-semibold rounded py-4 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>

          <p className="text-center text-text-body text-sm">
            Ainda não tem conta?{" "}
            <Link
              href="/signup"
              className="text-purple font-bold hover:underline"
            >
              Cadastre-se
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
