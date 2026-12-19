
import {PageFlip} from 'page-flip';

const bookElement = document.getElementById("book");

const pageFlip = new St.PageFlip(bookElement, {
    width: 400,
    height: 520,

    size: "stretch",
    minWidth: 280,
    maxWidth: 500,
    minHeight: 364,
    maxHeight: 650,

    showCover: true,
    drawShadow: true,
    flippingTime: 1000,
    usePortrait: true,
    maxShadowOpacity: 0.5,
    mobileScrollSupport: true
});

pageFlip.loadFromHTML(
    document.querySelectorAll(".page")
);

// Navegación
document.getElementById("next").addEventListener("click", () => {
    pageFlip.flipNext();
});

document.getElementById("prev").addEventListener("click", () => {
    pageFlip.flipPrev();
});

// Número de página
const pageNumber = document.getElementById("page-number");

function updatePage() {
    pageNumber.textContent =
        `${pageFlip.getCurrentPageIndex() + 1} / ${pageFlip.getPageCount()}`;
}

pageFlip.on("flip", updatePage);
updatePage();