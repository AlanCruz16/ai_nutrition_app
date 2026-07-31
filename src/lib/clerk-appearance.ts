import type { Appearance } from '@clerk/types'

// Mirrors the nutrition-facts design tokens in globals.css (docs/adr/0002).
export const clerkAppearance: Appearance = {
    variables: {
        colorPrimary: '#1A1A1A',
        colorBackground: '#FAFAF7',
        colorText: '#1A1A1A',
        colorDanger: '#D93025',
        colorInputBackground: '#FAFAF7',
        colorInputText: '#1A1A1A',
        borderRadius: '0.125rem',
        fontFamily: 'var(--font-archivo), sans-serif',
    },
    elements: {
        card: 'shadow-none border border-ink/15 rounded-none',
        headerTitle: 'font-sans text-ink',
        headerSubtitle: 'text-ink/60',
        formButtonPrimary:
            'bg-ink text-paper hover:bg-ink/90 rounded-none normal-case shadow-none',
        formFieldInput: 'rounded-none border-input',
        footerActionLink: 'text-ink hover:text-ink/80',
        identityPreviewEditButton: 'text-ink',
    },
}
