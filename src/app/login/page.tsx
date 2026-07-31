import { SignIn } from '@clerk/nextjs'
import { clerkAppearance } from '@/lib/clerk-appearance'

export default function LoginPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-paper">
            <SignIn routing="hash" appearance={clerkAppearance} />
        </div>
    )
}
