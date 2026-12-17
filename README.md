# React Imager: Fair Lady Z

[![Test and deploy](https://github.com/RickRieger/react-imager/actions/workflows/deploy.yml/badge.svg)](https://github.com/RickRieger/react-imager/actions/workflows/deploy.yml)

**Live: [rickrieger.github.io/react-imager](https://rickrieger.github.io/react-imager/)**

An image viewer in **React**, from the **Code Immersives** bootcamp in New York City (**June 2021**). It shows one of 12 photos of the Nissan Fairlady Z large, with the 12 as thumbnails below. You can click a thumbnail, step back and forward, or jump to a random photo.

## How it works

| Component | Its job |
| --- | --- |
| [`Imager`](src/components/Imager.jsx) | holds the list of photos and which one is shown, and has the buttons |
| [`Display`](src/components/Display.jsx) | shows the chosen photo large, and "3 of 12" |
| [`Thumbnail`](src/components/Thumbnail.jsx) | one small photo; clicking it shows that photo large |

**One number decides the photo.** `Imager` keeps the index of the shown photo in `state` (`iterator`). Every control just changes that number:

- **<** and **>** subtract or add one, and stop at the first and last photo
- **random** picks any index but the current one
- a **thumbnail** sends its own index up to `Imager`

`Display` gets the list and the index as props, and shows `images[iterator]`.

**Index or key?** The assignment asks which one to use. Both have a job here:

- the **index** says where a photo is in the array, so the buttons and thumbnails use it to choose a photo
- the **key** (an id made with `uuid` when the list is created) only tells React which thumbnail is which when it draws the list

**Images in `public`.** Files in `public/images` are copied as they are into the built site, so the code points to them with a plain path, such as `images/car1.jpg`.

## Run it

```bash
npm ci
npm start       # http://localhost:3000
npm test        # expected: 4 passing
npm run build   # the finished page, in dist/
```

The tests in [`App.test.jsx`](src/App.test.jsx) use **Vitest** and **React Testing Library** to click the buttons and thumbnails. **GitHub Actions** runs them on every push, and publishes the page on GitHub Pages only if they pass.

## Cleanup log

### 2026-12-17

My two commits on June 15, 2021 built the viewer. This cleanup fixes a few bugs, makes the page much lighter, moves the build to Vite, and puts it online.

**1. Photos 24.1 MB to 2.1 MB**

*Why:* the 12 photos were full camera size: up to 6000 pixels wide and 1.2 to 3.4 MB each. Each loaded twice, once as a thumbnail and once when shown large, so the page was slow, especially on a phone. The large photos are now at most 1600 pixels on a side, and `public/images/thumbs` has 300-pixel square thumbnails. The page loads about a tenth of what it did.

**2. Viewer bugs**

*Why:*

- **random** could pick the photo already shown, so sometimes nothing happened. It now picks from the other 11:

  ```jsx
  // before
  let number = this.getRandomInt(12);

  // after
  let number = this.getRandomInt(prevState.images.length - 1);
  if (number >= prevState.iterator) {
    number = number + 1;
  }
  ```

- the arrows used the numbers 10, 11 and 12 for the end of the list; they use the array's length now, and are disabled at either end
- the large photo was cropped to a strip a quarter of the screen tall, which cut off most of the tall photos; now the whole photo shows

**3. Keyboard and screen readers**

*Why:*

- the thumbnails were images you could click, which a keyboard can't reach; they're buttons now, and the one shown large is outlined
- every photo had `alt="car"`; each now says which photo it is, and the page says which is shown ("3 of 12")

**4. Styles and layout**

*Why:* `Imager.css` styled every `img`, `button` and `h1` on the page, and gave the whole page 10% padding. The styles now apply only to the viewer, and the page fits any width: the thumbnails are 6 across, or 3 on a phone.

**5. Create React App to Vite**

*Why:* Create React App is no longer maintained, and `react-scripts` 4 doesn't build on current Node. `npm audit` reported 220 advisories (20 critical), nearly all in its build tools. I moved the build to **Vite**, the usual replacement:

- the components are the same; the files with JSX are now `.jsx`
- `index.html` moved to the project root
- React went from 17 to 18 (`createRoot`)

Now 0 advisories.

**6. Tidy, tests, README**

*Why:*

- I removed two `console.log`s; one ran for every thumbnail each time the page redrew
- `App.css` was removed, since nothing imported it
- the 4 tests are new
- the instructions are kept below, unchanged

## Original assignment (from the instructor)

1. - Create an app called react-imager using create-react-app
2. - Remove logo.svg, reportWebVitals and setupTests.
3. - Look at TODAY"S LESSON for the layout
4. - Download 12 random images and put it in an images folder inside public folder.
5. - Create a components folder in src folder.
6. - Create an Imager.js component for all of the functionality. Child to App.js
* Create an array with paths to the 12 images.
* use <img src={grab path}> to plug in the images
* Path to image should be nameOfFolder/nameOfFile… Ex: images/photo2.jpeg (React will know to go to public folder for it)
7. - Create a Display.js component that hold the large image on the top of the page. Child to Imager.js
8. - Create a Thumbnail.js component that holds each of the 12 images as thumbnails. Child to Imager.js
9. - When the random button is clicked, a random image will be chosen and displayed on the Display.js. (Hint: Should you use Index or Key for this?)
10. - When the backwards button is clicked it goes to the previous image in the array, same for forward button it increments to the next image. (Hint: Should you use Index or Key for this?)
11. - When you click on thumbnail the image, the Display container should show that image. (Hint: Should you use Index or Key for this?)