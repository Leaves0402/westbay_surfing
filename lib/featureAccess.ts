import {
  canViewAnnouncements,
  canViewAttendancePage,
  canViewLessons,
  canViewMembers,
  canViewOperationsDashboard,
  canViewSurfTrips,
} from "@/lib/permissions";

const memberAccess = "僅正式社員、板務、幹部與管理員可使用。";

export const restrictedFeatures = {
  "/profile": { canView: () => true, message: "登入後即可查看自己的基本資料。" },
  "/lessons": { canView: canViewLessons, message: memberAccess },
  "/announcements": { canView: canViewAnnouncements, message: memberAccess },
  "/trips": { canView: canViewSurfTrips, message: memberAccess },
  "/admin/members": { canView: canViewMembers, message: memberAccess },
  "/attendance": { canView: canViewAttendancePage, message: "僅幹部與管理員可使用。" },
  "/dashboard": { canView: canViewOperationsDashboard, message: "僅板務、幹部與管理員可使用。" },
} as const;

export type RestrictedPath = keyof typeof restrictedFeatures;

export function isRestrictedFeature(path: string): path is RestrictedPath {
  return Object.hasOwn(restrictedFeatures, path);
}
