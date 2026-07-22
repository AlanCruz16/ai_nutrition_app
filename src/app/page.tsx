import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default async function Page() {
    const { userId } = await auth()

    if (userId) {
        redirect('/dashboard')
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-paper">
            <main className="flex flex-col items-center justify-center w-full flex-1 px-6 text-center md:px-20">
                <h1 className="text-6xl font-bold text-ink">
                    Welcome to <span className="text-protein">Nutrition Tracker</span>
                </h1>

                <p className="mt-3 text-2xl text-ink/70">
                    Track your meals and nutrition with the power of AI
                </p>

                <div className="flex items-center justify-center mt-8 space-x-4">
                    <Link href="/login" className={cn(buttonVariants({ size: 'lg' }), 'text-lg')}>
                        Login
                    </Link>
                    <Link
                        href="/signup"
                        className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'text-lg')}
                    >
                        Sign Up
                    </Link>
                </div>
            </main>
        </div>
    )
}
