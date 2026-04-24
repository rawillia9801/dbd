import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";
import { Panel } from "@/components/ui/panel";
import { signInWithPassword } from "@/app/auth/actions";

export default function SignInPage() {
  return (
    <MarketingShell>
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-lg items-center px-4 py-16">
        <Panel className="w-full p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7d6445]">Sign In</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#263128]">Return to your breeder workspace</h1>
          <form action={signInWithPassword} className="mt-8 grid gap-5">
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input type="email" name="email" required placeholder="owner@kennel.com" />
            </div>
            <div className="grid gap-2">
              <Label>Password</Label>
              <Input type="password" name="password" required placeholder="••••••••" />
            </div>
            <Button>Sign in</Button>
          </form>
          <p className="mt-6 text-sm text-[#667063]">
            New to DogBreederDocs?{" "}
            <Link href="/sign-up" className="font-semibold text-[#6b7d68]">
              Create an account
            </Link>
          </p>
        </Panel>
      </section>
    </MarketingShell>
  );
}
