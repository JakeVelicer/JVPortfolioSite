const categoryLinks = document.querySelectorAll("[data-project-category]");
const projectCards = document.querySelectorAll("[data-project-categories]");
const projectCategories = new Set(
    Array.from(categoryLinks, link => link.dataset.projectCategory)
);

function updateProjectFilter()
{
    const requestedCategory = window.location.hash.slice(1);
    const selectedCategory = projectCategories.has(requestedCategory) ? requestedCategory : "all";

    categoryLinks.forEach(link =>
    {
        const isSelected = link.dataset.projectCategory === selectedCategory;
        link.classList.toggle("ProjectCategoryButtonCurrent", isSelected);
        link.classList.toggle("ProjectCategoryButton", !isSelected);

        if (isSelected)
        {
            link.setAttribute("aria-current", "page");
        }
        else
        {
            link.removeAttribute("aria-current");
        }
    });

    projectCards.forEach(card =>
    {
        const categories = card.dataset.projectCategories.split(/\s+/);
        card.hidden = selectedCategory !== "all" && !categories.includes(selectedCategory);
    });
}

window.addEventListener("hashchange", updateProjectFilter);
updateProjectFilter();
