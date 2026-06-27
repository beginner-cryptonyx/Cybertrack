interface ShowcaseSectionProps {
    title: string;
    children: React.ReactNode;
}

export function ShowcaseSection({
    title,
    children,
}: ShowcaseSectionProps) {
    return (
        <section className="space-y-4">
            <h2 className="text-2xl font-semibold">{title}</h2>

            <div className="rounded-xl border border-border bg-background p-6">
                {children}
            </div>
        </section>
    );
}