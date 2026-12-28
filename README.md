# 404error — Backend learning platform

ქართული / English სასწავლო ვებსაიტი. არსებული Next.js 15 + React 19 + Supabase Auth/Postgres.

| კურსი | გაკვეთილი | მოდული |
| --- | ---: | ---: |
| Python | 37 | 8 |
| PostgreSQL | 12 | 3 |
| Django & REST API | 15 | 4 |
| Git & Software Engineering | 8 | 3 |
| **სულ** | **72** | **18** |

თითო გაკვეთილში თეორია, მაგალითი, ქართული/ინგლისური ტერმინები, კითხვები, დამოუკიდებელი პრაქტიკა, მოსალოდნელი Output და დასამალი ამოხსნა. მოდულების შემაჯამებელი და ცალკე კურსის საბოლოო გამოცდა. Frontend ამ ეტაპზე უცვლელია.

## ლოკალურად

დააყენე Node.js 22.19+ (LTS). არსებული პროექტიდან დააკოპირე .env.local ან .env.example-ის ასლი შეავსე Supabase URL-ით და Publishable Key-ით. რეალური .env ფაილები Git-ში არ ატვირთო.

```bash
npm ci
npm run dev -- --hostname 127.0.0.1
```

## შემოწმება

```bash
npm run typecheck
npm run check:python
npm run check:backend
npm run check:conflicts
npm run build
```

დამოუკიდებელი მაგალითი `examples/task-api` არის Django Task API; ინსტრუქციები მის README-შია. SQL seed: `public/downloads/postgresql-seed.sql`. Python პროექტი და SQL გაკვეთილები მხოლოდ სასწავლო ბაზაში გაუშვი.

## Supabase

არსებული public.lesson_progress ცხრილი ყველა კურსისთვის გამოიყენება. ძველი Python lesson_slug-ები შენარჩუნებულია, ახალი გაკვეთილების slug-ები უნიკალურია. არსებული პროექტისთვის ახალი SQL მიგრაცია არ არის საჭირო. ახალ პროექტში schema.sql ერთხელ გაუშვი SQL Editor-ში. გამოიყენე მხოლოდ publishable key, არასოდეს secret/service-role key.

## Cloudflare Workers

არსებული Next.js 15 ვერსია შენარჩუნებულია. OpenNext adapter და Wrangler უკვე კონფიგურირებულია. server-side exam POST API-ის გამო static Pages export საკმარისი არ არის.

1. Cloudflare Workers & Pages → Create application → Worker → Import a repository (GitHub). აირჩიე 404error-ის განახლებული branch და პროექტის root.
2. Build command: `npm run build:cloudflare`
3. Deploy command: `npx opennextjs-cloudflare deploy`
4. Build variables: NEXT_PUBLIC_SUPABASE_URL და NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (ორივე არსებული .env.local-იდან; მხოლოდ საჯარო გასაღები). Runtime-ზეც შეიძლება მიუთითო იგივე საჯარო ცვლადები. Build-time პარამეტრები აუცილებელია Next.js-ის NEXT_PUBLIC მნიშვნელობებისთვის.
5. გამოქვეყნების შემდეგ Supabase Authentication → URL Configuration: Site URL და redirect allowlist-ში დაამატე ზუსტი HTTPS დომენი საჭირო callback-ისთვის. გადაამოწმე signup/login/logout და პროგრესის შენახვა.

ადგილობრივი Cloudflare preview: `npm run preview`. ავტორიზებულ Wrangler-ით პირდაპირი deploy: `npm run deploy`.

შენიშვნა: გამოცდა სერვერზე აფასებს თეორიულ პასუხებს. 80%-იანი ზღვარი თვითშემოწმების მიზანია; ოფიციალური სერტიფიცირება და გაკვეთილების ჩაკეტვა არ არის ჩართული. პრაქტიკა კეთდება სტუდენტის კომპიუტერში.

ოფიციალური ინსტრუქცია: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
