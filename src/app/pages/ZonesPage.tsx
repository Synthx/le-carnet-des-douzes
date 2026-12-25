import type { FC } from 'react';
import { PageHeading } from '@/components/PageHeading.tsx';

export const ZonesPage: FC = () => {
    return (
        <>
            <title>Zones · Le Carnet des Douze</title>
            <PageHeading title="Zones" subtitle="Retrouve ce qu’il te reste à faire dans chaque zone." />
        </>
    );
};
