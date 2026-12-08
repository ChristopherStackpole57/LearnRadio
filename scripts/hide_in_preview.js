const params = new URLSearchParams(window.location.search);
const isPreview = params.get("preview") === "true";

if (isPreview) {
    console.log("hide");
    document.body.classList.add("preview-mode");
} else
{
    console.log("dont hide");
}