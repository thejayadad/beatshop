
### SETUP

### LAYOUT
- build components folder
```
app/
  page.tsx
components/
  header/AppHeader.tsx
  header/TopActions.tsx
  classes/ClassList.tsx
  classes/ClassCard.tsx
  ui/Button.tsx
  ui/IconButton.tsx
  ui/Kebab.tsx
  ui/StarRating.tsx
lib/
  types.ts


```

- tpyes directory
```
export type ClassItem = {
  id: string;
  title: string;
  owner: string;
  stacks: number;
  docs: number;
  rating: number; // 0–5
  color?: string; // optional tag color (e.g. "bg-yellow-400")
};

```

- install clsx
 - - npm i clsx
- React icons
-  - npm i react-icons

- update the favicon



## DATABASE AUTHENICATION
npm i -D prisma
npm i @prisma/client
npx prisma init
vercel setup
add the blob
npm i @vercel/blob


