import { SignupForm } from "@/components/auth/signup-form";
import { Suspense } from "react";

export default function SignupPage() {
    return (
        <div className="w-full min-h-screen flex items-center justify-center bg-background p-4">
            <Suspense>
                <SignupForm />
            </Suspense>
        </div>
    );
}
