# Dolce Brew Web

The customer app of a coffee shop: browse the menu, add drinks to the basket, order, and follow the order.

**[Live demo](https://dolce-brew-production-jonny.up.railway.app)** · **[Case study](https://jonny-amirshok-khalimov-website.vercel.app/#dolce-brew)** · **[Backend repository](https://github.com/Jonny-khalimov/Dolce-Brew)**

![Dolce Brew menu](docs/images/menu.jpg)

![Popular drinks on the home page](docs/images/popular.jpg)

## What it does

- Search, sort and filter the menu by category
- Keep a basket and place an order
- Follow an order through three stages
- Edit a profile and see points

## Stack

React, TypeScript, Redux Toolkit, Material UI, React Router, Axios

Each screen in [`src/app/screens`](src/app/screens) keeps its own Redux slice and selectors.

## Run locally

You need Node 22 and the [backend](https://github.com/Jonny-khalimov/Dolce-Brew) running on port 3003.

```bash
npm install
echo "REACT_APP_API_URL=http://localhost:3003" > .env
npm start                 # http://localhost:3000
```
