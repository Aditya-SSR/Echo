import Link from "next/link";

export const metadata = {
    title: "Echo",
    description: "One chat room for everyone. Type something, hit send, and it shows up for everybody right away.",
};

export default function Landing() {
    return (
        <div className="flex min-h-dvh flex-col bg-black">
            <header className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
                <span className="font-sans text-2xl font-black uppercase tracking-tighter text-white sm:text-3xl">
                    Echo<span className="text-[#4EA8DE]">.</span>
                </span>
                <Link href="/signin" className="text-sm text-muted transition-colors hover:text-fg">
                    Sign in
                </Link>
            </header>

            <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-6 pb-24">
                <h1 className="text-[clamp(2.75rem,8.5vw,7rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-white">
                    Say it <span className="text-accent">once</span>.
                    <br />
                    <span className="text-faint">Hear it everywhere.</span>
                </h1>

                <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                    Echo is one chat room for everyone. Type something, hit send, and it shows up for everybody right away.
                </p>

                <Link
                    href="/chat"
                    className="mt-10 inline-flex h-12 w-fit items-center rounded-full bg-accent px-7 text-base font-semibold text-black transition-colors hover:bg-accent/85"
                >
                    Try Echo
                </Link>
            </main>
        </div>
    );
}
