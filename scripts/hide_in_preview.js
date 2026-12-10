const params = new URLSearchParams(window.location.search);
const isPreview = params.get("preview") === "true";

if (isPreview) {
    document.body.classList.add("preview-mode");
}