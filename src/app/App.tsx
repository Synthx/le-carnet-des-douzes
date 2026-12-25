import { Effect } from 'effect';
import type { FC } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { Layout } from '@/components/Layout.tsx';
import { monsterService } from '@/domains/monster/services/monster.ts';
import { soulStoneService } from '@/domains/monster/services/soul-stone.ts';
import { ArchmonstersPage } from './pages/ArchmonstersPage.tsx';
import { ZonesPage } from './pages/ZonesPage.tsx';

/** Syncs every collection. A failure is only logged: data already saved stays usable. */
const syncAll = Effect.all(
    [monsterService.sync, soulStoneService.sync].map((sync) =>
        sync.pipe(Effect.catch((error) => Effect.logError(error))),
    ),
    { concurrency: 'unbounded', discard: true },
);

const App: FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout sync={syncAll} />}>
                    <Route path="/zones" element={<ZonesPage />} />
                    <Route path="/archmonsters" element={<ArchmonstersPage />} />
                    <Route path="*" element={<Navigate to="/zones" replace />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;
