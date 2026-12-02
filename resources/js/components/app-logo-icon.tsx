import { cn } from '@/lib/utils';

export default function AppLogoIcon({ className }: { className?: string }) {
    return (
        <span
            aria-hidden="true"
            className={cn('inline-grid size-8 place-items-center rounded-[22%] bg-[#302920]', className)}
        >
            <img src="/favicon.svg?v=2" alt="" width={24} height={24} className="size-3/4" />
        </span>
    );
}
