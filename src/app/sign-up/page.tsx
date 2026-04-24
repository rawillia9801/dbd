import Link from "next/link";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form";
import { Panel } from "@/components/ui/panel";
import { signUpWithPassword } from "@/app/auth/actions";

export default function SignUpPage() {
  return (
    <MarketingShell>
      <section className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-lg items-center px-4 py-16">
        <Panel className="w-full p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7d6445]">Sign Up</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#263128]">Create your breeder document system</h1>
          <form action={signUpWithPassword} className="mt-8 grid gap-5">
            <div className="grid gap-2">
              <Label>Breeder business name</Label>
              <Input name="businessName" required placeholder="Rose & Ridge Kennels" />
            </div>
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input type="email" name="email" required placeholder="owner@kennel.com" />
            </div>
            <div className="grid gap-2">
              <Label>Password</Label>
              <Input type="password" name="password" required minLength={8} placeholder="Minimum 8 characters" />
            </div>
            <Button>Create account</Button>
          </form>
          <p className="mt-6 text-sm text-[#667063]">
            Already have an account?{" "}
            <Link href="/sign-in" className="font-semibold text-[#6b7d68]">
              Sign in
            </Link>
          </p>
        </Panel>
      </section>
    </MarketingShell>
  );
}
