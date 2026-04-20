import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 shadow-xl rounded-2xl",
            headerTitle: "text-surface-900 dark:text-white",
            headerSubtitle: "text-surface-500",
            socialButtonsBlockButton: "border-surface-200 dark:border-surface-700 hover:bg-surface-50 dark:hover:bg-surface-700",
            formFieldLabel: "text-surface-700 dark:text-surface-300",
            formFieldInput: "bg-surface-50 dark:bg-surface-900 border-surface-200 dark:border-surface-700 text-surface-900 dark:text-white",
            footerActionLink: "text-brand-600 dark:text-brand-400",
          },
        }}
      />
    </div>
  );
}
