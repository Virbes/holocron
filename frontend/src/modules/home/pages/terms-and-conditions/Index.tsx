// @ts-nocheck
import { Head } from "@/components/Head";
import PublicLayout from '@/layouts/public/PublicLayout';

import { Terms } from './Terms';
import { Conditions } from './Conditions';

import type { } from '@/types';

export default function Index() {
    return (
        <PublicLayout>
            <Head title="Términos y Condiciones" />
            <Terms />
            <Conditions />
        </PublicLayout>
    )
}