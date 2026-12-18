const projects = document.querySelectorAll(".project a img")

projects.forEach((project) => {
    const originalPath = project.getAttribute("src");
    const imagename = project.getAttribute("src").slice(14, -4);
    const pngpath = `assets/images/${imagename}.png`;
    const gifpath = `assets/gifs/${imagename}.gif`
    const fallback = "assets/gifs/funny.gif";

    project.addEventListener("error", () => {
        if (project.getAttribute("src") != fallback){
            project.setAttribute("src", fallback);
        }
    })
    project.addEventListener("mouseenter", () => {
        project.setAttribute("src", gifpath);
    });

    project.addEventListener("mouseleave", () => {
        project.setAttribute("src", originalPath);
    })
}
)