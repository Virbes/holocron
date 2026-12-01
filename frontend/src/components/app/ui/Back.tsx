// @ts-nocheck
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from 'lucide-react';

import { Button } from '@/components/ui/button';


interface Props {
    url: string;
    text?: string;
}

export const Back = ({ url, text = 'Back' }: Props) => {
    const navigate = useNavigate();

    return (
        <Button variant="outline" onClick={() => navigate(url)} className="cursor-pointer">
            <ChevronLeft className="w-4 h-4" />
            {text}
        </Button>
    )
}