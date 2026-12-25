import type {Option} from "@/types/option.ts";
import {File, FileCode, FileText} from "lucide-vue-next";

export const typeOptions: Option[] = [
    {
        label: 'Все',
        value: undefined,
    },
    {
        label: 'TXT',
        value: 'TXT',
    },
    {
        label: 'PDF',
        value: 'PDF',
    },
    {
        label: 'DOCX',
        value: 'DOCX',
    },
]

export const sortOptions: Option[] = [
    {
        label: 'старые',
        value: 'old',
    },
    {
        label: 'новые',
        value: 'new',
    },
    {
        label: 'тяжелые',
        value: 'heavy',
    },
    {
        label: 'легкие',
        value: 'light',
    },
]

export const documentStyles = {
    PDF: {
        icon: FileText,
        color: 'text-rose-400',
        bg: 'bg-rose-400/10',
        border: 'border-rose-400/20',
        glow: 'group-hover:shadow-rose-400/20',
        glowBg: 'bg-rose-400',
        label: 'PDF',
    },
    TXT: {
        icon: File,
        color: 'text-sky-400',
        bg: 'bg-sky-400/10',
        border: 'border-sky-400/20',
        glow: 'group-hover:shadow-sky-400/20',
        glowBg: 'bg-sky-400',
        label: 'TXT',
    },
    DOCX: {
        icon: FileCode,
        color: 'text-blue-400',
        bg: 'bg-blue-400/10',
        border: 'border-blue-400/20',
        glow: 'group-hover:shadow-blue-400/20',
        glowBg: 'bg-blue-400',
        label: 'DOCX',
    },
} as const