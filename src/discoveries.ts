import anvilStoneImage from "./assets/anvil-stone.png";
import atlatlImage from "./assets/atlatl.png";
import boneNeedleImage from "./assets/Bone-needle-separate.png";
import obsidianImage from "./assets/obsidian-transparent.png";
import tsunamiImage from "./assets/tsunami.png";
import { discoveries } from "./content.ts";
import type { Discovery } from "./content.ts";

type DiscoveryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const discoveryImages: Partial<Record<Discovery["icon"], DiscoveryImage>> = {
  stone: {
    src: anvilStoneImage,
    alt: "Illustration of stone flakes and cores arranged on an anvil stone",
    width: 696,
    height: 568,
  },
  atlatl: {
    src: atlatlImage,
    alt: "Preserved wooden atlatl fragment recovered from EkTb-9",
    width: 800,
    height: 128,
  },
  wave: {
    src: tsunamiImage,
    alt: "Sediment profile showing the sand layer associated with a possible tsunami or major storm",
    width: 600,
    height: 120,
  },
  hearth: {
    src: boneNeedleImage,
    alt: "Two views of a bone needle recovered from EkTb-9",
    width: 800,
    height: 125,
  },
  obsidian: {
    src: obsidianImage,
    alt: "Obsidian artifacts recovered from EkTb-9",
    width: 1915,
    height: 618,
  },
};

function createDiscoveryImage(image: DiscoveryImage, icon: Discovery["icon"]) {
  const figure = document.createElement("figure");
  figure.className = `discovery-media discovery-media--${icon}`;

  const img = document.createElement("img");
  img.src = image.src;
  img.alt = image.alt;
  img.width = image.width;
  img.height = image.height;
  img.loading = "lazy";
  figure.append(img);
  return figure;
}

export function setupDiscoveries() {
  const grid = document.querySelector<HTMLDivElement>("#discovery-grid");
  if (!grid) {
    throw new Error("Missing discoveries grid: #discovery-grid");
  }

  discoveries.forEach((discovery) => {
    const article = document.createElement("article");
    article.className = "discovery-card";

    const top = document.createElement("div");
    top.className = "discovery-card-top";
    const number = document.createElement("span");
    number.textContent = discovery.number;
    top.append(number);
    article.append(top);

    const image = discoveryImages[discovery.icon];
    if (image) {
      article.append(createDiscoveryImage(image, discovery.icon));
    }

    const age = document.createElement("p");
    age.className = "discovery-age";
    age.textContent = discovery.age;
    const title = document.createElement("h3");
    title.textContent = discovery.title;
    const description = document.createElement("p");
    description.textContent = discovery.description;

    article.append(age, title, description);
    grid.append(article);
  });
}
