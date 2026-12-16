# React Tabs Component

A small, reusable **Tabs** component built with React. It renders tab buttons from props and remembers the last selected tab in `localStorage`.

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

## ✨ Features

- Controlled-by-props data: pass any array of `{ id, title, content }` tabs
- Active tab state with `useState`
- Selected tab is persisted in `localStorage` and restored on reload
- Styled with a yellow underline and hover effects; global color variables for easy theming
- Responsive, dependency-free (React only)

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:5173
```

## 📁 Project structure

```
src/
  Tabs.jsx       # The reusable Tabs component
  TabsData.js    # Sample tab data passed from App
  App.jsx        # Renders <Tabs tabs={TabsData} />
  index.css      # Styles and color variables
```

## 📬 Contact

- GitHub: [@panteasaie](https://github.com/panteasaie)
- LinkedIn: [Pantea Saei](https://www.linkedin.com/in/pantea-saei-0158b3274)

## 📄 License

[MIT](LICENSE)
