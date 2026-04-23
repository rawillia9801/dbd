import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#090806]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-stone-400 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-semibold text-stone-100">DogBreederDocs.online</p>
          <p className="mt-3 max-w-md leading-7">
            Premium document infrastructure for dog breeders, kennel operators, and puppy-placement businesses.
          </p>
        </div>
        <div className="grid gap-2">
          <Link href="/features" className="hover:text-white">
            Features
          </Link>
          <Link href="/pricing" className="hover:text-white">
            Pricing
          </Link>
          <Link href="/demo" className="hover:text-white">
            Demo / Contact
          </Link>
        </div>
        <div className="grid gap-2">
          <Link href="/sign-in" className="hover:text-white">
            Sign In
          </Link>
          <Link href="/sign-up" className="hover:text-white">
            Sign Up
          </Link>
          <Link href="/app" className="hover:text-white">
            Workspace
          </Link>
        </div>
      </div>
    </footer>
  );
}
