import type {Message} from "@/types/message.ts";

export const messagesData: Message[] = [
    {
        id: 1,
        role: "USER",
        content: "Объясни, что такое RAG и как он работает в связке с Qdrant.",
    },
    {
        id: 2,
        role: "ASSISTANT",
        content: `RAG (Retrieval-Augmented Generation) — это подход, при котором языковая модель использует внешние данные для формирования ответа.

Основной процесс состоит из нескольких этапов:

1. **Retrieval** — поиск релевантных фрагментов документов.
2. **Augmentation** — добавление найденного контекста к запросу пользователя.
3. **Generation** — генерация ответа языковой моделью на основе полученного контекста.

В твоём случае Qdrant хранит векторные представления фрагментов документов и позволяет находить наиболее релевантные части по смыслу.`,

    },
    {
        id: 3,
        role: "USER",
        content: "А зачем тогда нужны embeddings?",
    },
    {
        id: 4,
        role: "ASSISTANT",
        content: `Embeddings — это числовые векторы, которые представляют смысл текста.

Например, фразы:

- «Как запустить сервер?»
- «Какая команда нужна для старта приложения?»

Могут иметь близкие векторные представления, несмотря на то что слова у них разные.

Благодаря этому Qdrant может искать документы не только по совпадению слов, но и по смысловой близости.`,
    },
    {
        id: 5,
        role: "USER",
        content: "Покажи пример создания embedding через Node.js",
    },
    {
        id: 6,
        role: "ASSISTANT",
        content: `Пример запроса к embedding API:

\`\`\`typescript
const response = await fetch("http://localhost:1235/v1/embeddings", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify({
        model: "text-embedding-nomic-embed-text-v1.5",
        input: "Как создать embedding для текста?",
    }),
});

const data = await response.json();

const embedding = data.data[0].embedding;
\`\`\`

Полученный массив чисел можно сохранить в Qdrant и использовать для поиска похожих текстов.`,
    },
];