import galleryItems from "./app.js";

const galleryList = document.querySelector(".js-gallery");

//render
const renderItems = (galleryItems, container) => {
  const galleryHTML = galleryItems
    .map(
      (item) => `<li class="gallery__item">
  <a
    class="gallery__link"
    href="#"
  >
    <img
      class="gallery__image"
      src="${item.preview}"
      data-source="${item.original}"
      alt="${item.description}"
    />
  </a>
</li>`
    )
    .join("");
  container.innerHTML = galleryHTML;
};
renderItems(galleryItems, galleryList);

//

const handleOpenImg = (event) => {
  event.preventDefault();
  if (event.target.tagName === "IMG") {
    const target = event.target;
    const bigImg = target.dataset.source;
    const altImg = target.alt;

    const lightbox = document.querySelector(".js-lightbox");
    lightbox.classList.add("is-open");

    const lightboxImage = document.querySelector(".lightbox__image");
    lightboxImage.src = bigImg;
    lightboxImage.alt = altImg;

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightboxImage.src = "";
      lightboxImage.alt = "";
    };

    // const btnClose = document.querySelector("[close-lightbox]");
    // const overlayClose = document.querySelector(".lightbox__overlay");

    document.addEventListener("click", (event) => {
      if (event.target.dataset.action === "close-lightbox") {
        closeLightbox();
      }
      if (event.target.classList.contains("lightbox__overlay")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }
};

galleryList.addEventListener("click", handleOpenImg);