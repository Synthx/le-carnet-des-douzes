import { Effect } from 'effect';
import { type FC, useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import { Header } from './Header.tsx';
import styles from './Layout.module.scss';
import { Loader } from './Loader.tsx';

type Props = {
    /** Prepares the data the pages need. Must be a stable reference: it runs again when it changes. */
    sync: Effect.Effect<void>;
};

export const Layout: FC<Props> = ({ sync }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        // An aborted sync never reaches `setIsLoading`.
        Effect.runFork(sync.pipe(Effect.andThen(Effect.sync(() => setIsLoading(false)))), {
            signal: controller.signal,
        });

        return () => controller.abort();
    }, [sync]);

    return (
        <div className={styles.layout}>
            <div className={styles.top}>
                <Header />
            </div>
            <main className={styles.main}>{isLoading ? <Loader /> : <Outlet />}</main>
            <footer className={styles.footer}>Application non officielle, non affiliée à Ankama.</footer>
        </div>
    );
};
