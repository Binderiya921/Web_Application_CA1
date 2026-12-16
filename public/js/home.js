//retrieve projects
async function loadFeaturedProjects(){
    const container = document.getElementById("featuredProjects");
    const status = document.getElementById("status");
    status.textContent = "Loading projects...";

    try{
        //retrieve projects from Node.js
        const response = await fetch("/api/Patterns");
        if (!response.ok){
            throw new Error("Unable to retrieve projects");
        }
        //convert JSON into javaScript objects
        const projects = await response.json();
        
		//select three projects
        const featuredProjects = projects.slice(0, 3);
        container.innerHTML = "";

        if (featuredProjects.length === 0){
            status.textContent = "No projects available.";
            return;
        }

        //create a card for each project
        featuredProjects.forEach(function (project){
            const card = document.createElement("article");
            card.className = "project-card";
            //add image
            if (project.image){
                const image = document.createElement("img");
                image.src = "images/" + project.image;
                image.alt = project.name;
                card.appendChild(image);
            }

            //create card content
            const content = document.createElement("div");
            content.className = "project-card-content";

            //project name
			const name = document.createElement("h3");
            name.textContent = project.name;

            //craft type
			const craft = document.createElement("p");
            craft.textContent = project.craftType;

            //diificulty
			const difficulty = document.createElement("span");
            difficulty.className = "difficulty " + project.difficulty.toLowerCase();
            difficulty.textContent = project.difficulty;

            //completion time
			const time = document.createElement("p");
            time.textContent = "Estimated Time: " + project.estimatedHours + " hours";

            //link to the details page
            const link = document.createElement("a");
            link.href = "details.html?id=" + project._id;
            link.className = "button";
            link.textContent = "View Project";

            //add elements to the card
            content.appendChild(name);
            content.appendChild(craft);
            content.appendChild(difficulty);
            content.appendChild(time);
            content.appendChild(link);

            //completed card to homepage
			card.appendChild(content);
            container.appendChild(card);

        });

        //remove a loading message
		status.textContent = "";

	//error message
    }catch (error){
        console.error(error);
        status.textContent = "Error loading projects.";
    }
}
//run when the page loads
loadFeaturedProjects();
