import SignInForm from "@/components/SignInForm";

export default function SignInPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold">Sign in</h1>
      <p className="mt-2 text-sm text-zinc-600">Welcome back.</p>
      <div className="mt-6">
        <SignInForm />
      </div>
    </main>
  );
}

import Link from "next/link";

<Link href="/sign-up" className="text-sm text-blue-600 hover:underline">
  Create an account
</Link>
