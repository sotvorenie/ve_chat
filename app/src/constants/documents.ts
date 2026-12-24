import type {Option} from "@/types/option.ts";

export const typeOptions: Option[] = [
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