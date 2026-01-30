let imgs = [];
const GAP = 38;
const files = ["00.jpg","01.jpg","02.jpg","03.jpg","04.jpg","05.jpg"];

function preload() {
  for (let f of files) imgs.push(loadImage(f));
}

function setup() {
  createCanvas(800, 4000);
}

function draw() {
  background(255);
  let y = 0;
  for (let img of imgs) {
    image(img, 0, y);
    y += img.height + GAP;
  }
}