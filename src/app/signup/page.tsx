import { SignUp } from '@clerk/nextjs'
import { clerkAppearance } from '@/lib/clerk-appearance'

export default function SignupPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-paper">
            <SignUp routing="hash" appearance={clerkAppearance} />
        </div>
    )
}
