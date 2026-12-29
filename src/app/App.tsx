import { type FC, lazy, StrictMode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import Layout from '@/app/layout/Layout.tsx';
import { NotificationProvider } from '@/components/NotificationProvider.tsx';
import { monsterService } from '@/domains/monster/services/monster.ts';
import { soulStoneService } from '@/domains/monster/services/soul-stone.ts';

const ArchmonstersPage = lazy(() => import('./pages/ArchmonstersPage.tsx'));
const ZonesPage = lazy(() => import('./pages/ZonesPage.tsx'));

const syncAll = (signal: AbortSignal) =>
    Promise.all([monsterService.sync, soulStoneService.sync].map((sync) => sync(signal)));

const App: FC = () => {
    return (
        <StrictMode>
            <NotificationProvider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<Layout sync={syncAll} />}>
                            <Route path="/zones" element={<ZonesPage />} />
                            <Route path="/archmonsters" element={<ArchmonstersPage />} />
                            <Route path="*" element={<Navigate to="/zones" replace />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </NotificationProvider>
        </StrictMode>
    );
};

export default App;
