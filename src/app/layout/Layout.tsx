import { type FC, Suspense, useEffect, useEffectEvent, useState } from 'react';
import { Outlet } from 'react-router';
import { useNotification } from '@/contexts/notification.ts';
import type { Result } from '@/types/result.ts';
import LayoutHeader from './LayoutHeader.tsx';
import styles from './Layout.module.scss';
import Loader from '../../components/indicator/Loader.tsx';

type Props = {
    sync: (signal: AbortSignal) => Promise<Result<void, Error>[]>;
};

const Layout: FC<Props> = ({ sync }) => {
    const [isLoading, setIsLoading] = useState(true);
    const { push, dismiss } = useNotification();

    const startSync = useEffectEvent((signal: AbortSignal) => sync(signal));

    const finishSync = useEffectEvent((results: Result<void, Error>[]) => {
        setIsLoading(false);

        const failures = results.filter((result) => !result.ok);
        failures.forEach(({ error }) => console.error(error));
        if (failures.length > 0) {
            push({
                key: 'sync',
                type: 'error',
                message: 'Les données n’ont pas pu être mises à jour. Recharge la page pour réessayer.',
            });
        } else {
            dismiss('sync');
        }
    });

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        void startSync(signal).then((results) => {
            if (!signal.aborted) {
                finishSync(results);
            }
        });

        return () => controller.abort();
    }, []);

    return (
        <div className={styles.layout}>
            <div className={styles.top}>
                <LayoutHeader />
            </div>
            <main className={styles.main}>
                {isLoading ? (
                    <Loader />
                ) : (
                    <Suspense fallback={<Loader />}>
                        <Outlet />
                    </Suspense>
                )}
            </main>
            <footer className={styles.footer}>Application non officielle, non affiliée à Ankama.</footer>
        </div>
    );
};

export default Layout;
