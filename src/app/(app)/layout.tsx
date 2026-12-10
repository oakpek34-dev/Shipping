import { Suspense } from "react";
import { Nav } from "@/components/nav";
import { SubmitButton } from "@/components/form";
import { APP_NAME } from "@/lib/app";
import { requireCtx } from "@/lib/session";
import { logout } from "../(auth)/actions";

async function Account() {
  const ctx = await requireCtx();
  return (
    <div className="flex items-center justify-between gap-3 lg:block">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-white">{ctx.org.name}</p>
        <p className="truncate text-xs text-slate-400">{ctx.user.email}</p>
      </div>
      <form action={logout} className="lg:mt-2">
        <SubmitButton className="cursor-pointer text-xs font-medium text-slate-400 hover:text-white">Sign out</SubmitButton>
      </form>
    </div>
  );
}

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="flex shrink-0 flex-col gap-3 bg-ink p-3 lg:sticky lg:top-0 lg:h-screen lg:w-52 lg:gap-5 lg:p-4">
        <div className="flex items-center gap-2 px-1 text-base font-semibold text-white">
          <span className="grid size-7 place-items-center rounded-lg bg-brand text-sm">↗</span>
          {APP_NAME}
        </div>
        <div className="overflow-x-auto">
          <Suspense>
            <Nav />
          </Suspense>
        </div>
        <div className="border-t border-white/10 pt-3 lg:mt-auto">
          <Suspense fallback={<div className="h-9" />}>
            <Account />
          </Suspense>
        </div>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
