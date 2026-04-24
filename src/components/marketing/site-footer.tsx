import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#d1c6b4] bg-[#f3eee5]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-[#677064] sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-semibold text-[#263128]">DogBreederDocs.online</p>
          <p className="mt-3 max-w-md leading-7">
            Premium document infrastructure for dog breeders, kennel operators, and puppy-placement businesses.
          </p>
        </div>
        <div className="grid gap-2">
          <Link href="/features" className="hover:text-[#263128]">
            Features
          </Link>
          <Link href="/pricing" className="hover:text-[#263128]">
            Pricing
          </Link>
          <Link href="/demo" className="hover:text-[#263128]">
            Demo / Contact
          </Link>
        </div>
        <div className="grid gap-2">
          <Link href="/sign-in" className="hover:text-[#263128]">
            Sign In
          </Link>
          <Link href="/sign-up" className="hover:text-[#263128]">
            Sign Up
          </Link>
          <Link href="/app" className="hover:text-[#263128]">
            Workspace
          </Link>
        </div>
      </div>
    </footer>
  );
}
