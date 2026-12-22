import {FileText, Search, Sparkles} from "lucide-vue-next";

export const indexHello = 'Привет! Я veChat — твой AI-помощник. Задай вопрос или найди нужную информацию в документах компании.'

export const indexSuggestions = [
    {
        icon: FileText,
        title: 'Работа с документами',
        description: 'Найди информацию в корпоративной документации',
        fullDescription:
        `
           <p>
            Я могу помочь тебе разобраться в корпоративных документах,
            технических заданиях, инструкциях и внутренних регламентах компании.
          </p>
        
          <p>
            Задавай вопросы по загруженным материалам, проси краткие пересказы,
            сравнивай информацию из разных документов или находи конкретные
            сведения, не тратя время на ручной поиск.
          </p>
        
          <div class="space-y-3">
            <p class="font-medium text-light">
              Например, ты можешь попросить:
            </p>
        
            <ul class="space-y-2.5 pl-1">
              <li class="flex items-start gap-3">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                <span>Кратко пересказать документ и выделить основные требования.</span>
              </li>
        
              <li class="flex items-start gap-3">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                <span>Найти этапы, описанные в инструкции по развёртыванию проекта.</span>
              </li>
        
              <li class="flex items-start gap-3">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                <span>Определить требования к авторизации пользователей на основе документации.</span>
              </li>
            </ul>
          </div>
        
          <div class="rounded-xl border border-accent/20 bg-accent/5 p-4">
            <p class="text-sm leading-6 text-light/90">
              Я постараюсь подготовить ответ на основе доступных документов,
              указать использованные источники и помочь тебе самостоятельно
              проверить найденную информацию.
            </p>
          </div>
        `
    },
    {
        icon: Search,
        title: 'Найти информацию',
        description: 'Задай вопрос по внутренним материалам компании',
        fullDescription: `
            <p>
                Не знаешь, где искать нужную информацию? Просто опиши свой вопрос обычным языком, и я постараюсь найти ответ в доступной корпоративной базе знаний.
              </p>
            
              <p>
                Вместо того чтобы открывать десятки файлов, изучать документацию и искать нужные фрагменты вручную, ты можешь получить краткий и структурированный ответ с наиболее важными деталями.
              </p>
            
              <div class="space-y-3">
                <p class="font-medium text-light">
                  Например, ты можешь спросить:
                </p>
            
                <ul class="space-y-2.5 pl-1">
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Какие технологии используются в текущем проекте?</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Как правильно настроить окружение для разработки?</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Где описан процесс согласования изменений?</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Какие требования предъявляются к новому функционалу?</span>
                  </li>
                </ul>
              </div>
            
              <div class="rounded-xl border border-accent/20 bg-accent/5 p-4">
                <p class="text-sm leading-6 text-light/90">
                  Я помогу собрать информацию из доступных материалов, структурировать её и объяснить понятным языком, чтобы ты мог быстрее разобраться в нужном вопросе.
                </p>
              </div>
        `,
    },
    {
        icon: Sparkles,
        title: 'Помощь с задачей',
        description: 'Разберись в сложном вопросе вместе с AI',
        fullDescription: `
            <p>
                Используй меня как интеллектуального помощника для решения повседневных рабочих задач. Вместе мы сможем разобраться в сложных вопросах, найти подходящее решение и упростить работу над проектами.
             </p>
            
              <p>
                Я могу помочь разобраться в технической теме, составить план реализации функционала, проанализировать требования, подготовить черновик документации или предложить несколько вариантов решения проблемы.
              </p>
            
              <div class="space-y-3">
                <p class="font-medium text-light">
                  Например, ты можешь попросить:
                </p>
            
                <ul class="space-y-2.5 pl-1">
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Разбить задачу на отдельные этапы реализации.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Объяснить принцип работы архитектуры простыми словами.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Проанализировать требования и выделить потенциальные сложности.</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <span class="mt-2 size-1.5 shrink-0 rounded-full bg-accent"></span>
                    <span>Подготовить чек-лист для проверки готового функционала.</span>
                  </li>
                </ul>
              </div>
            
              <div class="rounded-xl border border-accent/20 bg-accent/5 p-4">
                <p class="text-sm leading-6 text-light/90">
                  Опиши свою задачу, приложи необходимые материалы или задай уточняющий вопрос. Я помогу структурировать проблему, разобраться в деталях и найти наиболее подходящее решение.
                </p>
              </div>
        `,
    },
]