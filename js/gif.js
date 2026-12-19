const projects = document.querySelectorAll(".project a img")

projects.forEach((project) => {
    const originalPath = project.getAttribute("src");
    const imagename = project.getAttribute("src").slice(14, -4);
    const gifpath = `assets/gifs/${imagename}.gif`
    const fallback = "assets/gifs/funny.gif"; //Use for testing

    project.addEventListener("error", () => {
        if (project.getAttribute("src") != originalPath){
            project.setAttribute("src", originalPath);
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