'use client'

import { UserButton, useUser } from "@clerk/nextjs"

export default function UserNav() {
    const { isSignedIn, user } = useUser();

    if (!isSignedIn) return null;

    return (
        <div className="absolute top-4 right-4 flex items-center space-x-4">
            <span className="font-mono text-sm text-ink/70">{user.primaryEmailAddress?.emailAddress}</span>
            <a href="/profile" className="text-sm font-medium text-ink/70 hover:text-ink transition-colors">My Profile</a>
            <UserButton afterSignOutUrl="/" />
        </div>
    )
}
