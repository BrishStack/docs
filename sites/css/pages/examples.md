# Examples

Eleven whole sites in plain HTML. Take one as a start, or look up how a part of it is made. All names and stories in them are made up.

## With a build

Each has one stylesheet, made by the `bscss` command. A picture leads to the source.

- [![The first page of Looma](shots/ecommerce.jpg)](https://github.com/BrishStack/css/tree/main/examples/ecommerce) **Looma.** A shop for the home: list, product, basket.
- [![The first page of Pulse](shots/social.jpg)](https://github.com/BrishStack/css/tree/main/examples/social) **Pulse.** A network: the feed, messages and a profile.
- [![The first page of The Meridian](shots/news.jpg)](https://github.com/BrishStack/css/tree/main/examples/news) **The Meridian.** A newspaper: front page, article, opinion.
- [![The first page of Relay](shots/landing.jpg)](https://github.com/BrishStack/css/tree/main/examples/landing) **Relay.** A page that sells one product, with prices.
- [![The first page of Kestrel](shots/startup.jpg)](https://github.com/BrishStack/css/tree/main/examples/startup) **Kestrel.** A young company, dark, with docs and a list of changes.
- [![The first page of Northwind Advisory](shots/business.jpg)](https://github.com/BrishStack/css/tree/main/examples/business) **Northwind Advisory.** A firm of advisers, with services and contact.
- [![The first page of Portfolio](shots/portfolio.jpg)](https://github.com/BrishStack/css/tree/main/examples/portfolio) **Portfolio.** A developer, with case studies and a blog.
- [![The first page of Aarav & Maya](shots/wedding.jpg)](https://github.com/BrishStack/css/tree/main/examples/wedding) **Aarav & Maya.** A wedding: the story, the day, the answer card.

## Without a build

These load the script that [styles the page in the browser](/docs/in-the-browser).

- [![The first page of Field Manual](shots/wiki.jpg)](https://github.com/BrishStack/css/tree/main/examples/wiki) **Field Manual.** A handbook with a list of pages at the side.
- [![The first page of Indie Index](shots/directory.jpg)](https://github.com/BrishStack/css/tree/main/examples/directory) **Indie Index.** A list of tools with search and filters.
- [![The first page of Findr](shots/search.jpg)](https://github.com/BrishStack/css/tree/main/examples/search) **Findr.** A search engine: the empty page, and results.

## Run one

```sh
git clone https://github.com/BrishStack/css.git
cd css
npm ci
npm run build
npx vite --open /examples/ecommerce/
```

To change its styles, run `npm run watch` in the folder of the example.
