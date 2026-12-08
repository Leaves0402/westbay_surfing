"use client";

import { BookOpen, Info, RefreshCw } from "lucide-react";
import { LessonsPanel } from "@/components/lessons/LessonsPanel";
import { FeatureLock } from "@/components/navigation/FeatureLock";
import { Navbar } from "@/components/Navbar";
import { Card } from "@/components/ui/Card";
import { canViewLessons } from "@/lib/permissions";
import { useAuthProfile } from "@/lib/useAuthProfile";

export default function LessonsPage() {
  const {
    user,
    profile,
    isLoading,
    statusMessage,
    setStatusMessage,
    handleGoogleLogin,
    handleLogout,
  } = useAuthProfile();

  const canView = canViewLessons(profile);

  return (
    <main className="min-h-screen bg-appBg text-text-primary">
      <Navbar
        user={user}
        profile={profile}
        isLoading={isLoading}
        onLogin={handleGoogleLogin}
        onLogout={handleLogout}
      />

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <Card className="mb-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-primary">
              <BookOpen size={22} strokeWidth={1.75} />
            </span>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">社課</h1>
              <p className="mt-1 text-sm text-text-secondary">
                查看社課時間、教學與名額，並在這裡完成報名或候補。
              </p>
            </div>
          </div>
        </Card>

        {isLoading ? (
          <Card className="flex items-center gap-2 text-sm text-text-secondary">
            <RefreshCw size={16} className="animate-spin" />
            正在讀取登入狀態...
          </Card>
        ) : !user || !canView ? (
          <FeatureLock path="/lessons" />
        ) : (
          <LessonsPanel
            userId={user.id}
            profile={profile}
            onStatusMessage={setStatusMessage}
          />
        )}

        {statusMessage && (
          <Card className="mt-6 flex items-start gap-2 text-sm text-text-secondary">
            <Info size={16} className="mt-0.5 shrink-0 text-text-secondary" />
            <span>{statusMessage}</span>
          </Card>
        )}
      </div>
    </main>
  );
}
