const projects = document.querySelectorAll(".project a img")

projects.forEach((project) =>
{
    project.addEventListener("mouseenter",() => {
        project.setAttribute("src", "assets/gifs/funny.gif")
    });

    project.addEventListener("mouseleave", () => {
        //console.log(project.getAttribute("src").slice(-3));
    })
}
)