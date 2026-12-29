import type { FC } from 'react';
import PageHeading from '@/components/layout/PageHeading.tsx';

const ZonesPage: FC = () => {
    return (
        <>
            <title>Zones · Le Carnet des Douze</title>
            <PageHeading title="Zones" subtitle="Retrouve ce qu’il te reste à faire dans chaque zone." />
        </>
    );
};

export default ZonesPage;
