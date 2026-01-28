import SignUpForm from "@/components/SignUpForm";

export default function SignUpPage() {
  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold">Sign up</h1>
      <p className="mt-2 text-zinc-600">
        Create an account to access courses.
      </p>

      <div className="mt-6">
        <SignUpForm />
      </div>
    </main>
  );
}
