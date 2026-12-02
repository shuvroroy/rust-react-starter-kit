import '../../css/welcome.css';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, BookOpen, Terminal } from 'lucide-react';
import crateArtwork from '../../images/cargo-crate.svg';
import { dashboardUrl } from '@/lib/team-urls';

type WelcomeProps = {
    frameworkVersion: string;
};

export default function Welcome({ frameworkVersion }: WelcomeProps) {
    const { auth, canRegister, currentTeam } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <div className="kit-welcome flex min-h-screen flex-col items-center p-6 lg:justify-center lg:p-8">
                <header className="mb-6 w-full max-w-[335px] text-sm not-has-[nav]:hidden lg:max-w-4xl">
                    <nav aria-label="Account" className="flex items-center justify-end gap-4">
                        {auth.user ? (
                            <Link
                                href={dashboardUrl(currentTeam)}
                                className="inline-block rounded-sm border border-(--nav-border) px-5 py-1.5 text-sm leading-normal hover:border-(--nav-border-hover)"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal hover:border-(--nav-border)"
                                >
                                    Log in
                                </Link>
                                {canRegister && (
                                    <Link
                                        href="/register"
                                        className="inline-block rounded-sm border border-(--nav-border) px-5 py-1.5 text-sm leading-normal hover:border-(--nav-border-hover)"
                                    >
                                        Register
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </header>
                <div className="flex w-full items-center justify-center lg:grow motion-safe:transition-opacity motion-safe:duration-750 motion-safe:starting:opacity-0">
                    <main className="w-full max-w-[335px] lg:max-w-4xl">
                        <div className="kit-cover">
                            <section className="kit-intro" aria-labelledby="welcome-heading">
                                <h1 id="welcome-heading">
                                    Rust&nbsp;<span>+</span>&nbsp;React starter&nbsp;kit
                                </h1>
                                <p>
                                    Inertia connects the Rust backend to React, with authentication and account settings
                                    built in.
                                </p>
                                <div className="kit-actions">
                                    <a className="kit-primary" href="https://laravel.com/rust/docs/installation">
                                        <BookOpen size={16} aria-hidden="true" /> Read the docs
                                    </a>
                                    <a className="kit-text-link" href="https://cloud.laravel.com">
                                        Deploy <ArrowUpRight size={15} aria-hidden="true" />
                                    </a>
                                </div>
                            </section>
                            <figure className="kit-art">
                                <div className="kit-drawing">
                                    <img src={crateArtwork} width="440" height="370" alt="" />
                                </div>
                                <figcaption>
                                    <span>
                                        <Terminal size={15} aria-hidden="true" /> Laravel for Rust
                                    </span>
                                    <span>v{frameworkVersion}</span>
                                </figcaption>
                            </figure>
                        </div>
                        <a className="kit-book" href="https://doc.rust-lang.org/book/">
                            The Rust Programming Language <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                    </main>
                </div>
                <div aria-hidden="true" className="hidden h-14.5 lg:block" />
            </div>
        </>
    );
}
