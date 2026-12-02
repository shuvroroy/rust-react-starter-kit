import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export function useMobileNavigation() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;

        const close = () => setOpen(false);
        const stopNavigate = router.on('navigate', close);
        const stopSuccess = router.on('success', close);

        return () => {
            stopNavigate();
            stopSuccess();
        };
    }, [open]);

    return [open, setOpen] as const;
}
