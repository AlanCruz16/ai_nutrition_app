'use client'

import { UserButton, useUser } from "@clerk/nextjs"

export default function UserNav() {
    const { isSignedIn, user } = useUser();

    if (!isSignedIn) return null;

    return (
        <div className="absolute top-4 right-4 left-4 flex flex-wrap items-center justify-end gap-x-4 gap-y-2 sm:left-auto">
            <span className="min-w-0 max-w-[45vw] truncate font-mono text-sm text-ink/70 sm:max-w-xs">{user.primaryEmailAddress?.emailAddress}</span>
            <a href="/profile" className="shrink-0 text-sm font-medium text-ink/70 hover:text-ink transition-colors">My Profile</a>
            <UserButton afterSignOutUrl="/" />
        </div>
    )
}
