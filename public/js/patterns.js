//get html elements
const search = document.getElementById("search");
const craftFilter = document.getElementById("craftFilter");
const difficultyFilter = document.getElementById("difficultyFilter");
const categoryFilter = document.getElementById("categoryFilter");
const yarnFilter = document.getElementById("yarnFilter");
const sortFilter = document.getElementById("sortFilter");
const container = document.getElementById("projectContainer");
const resultCount = document.getElementById("resultCount");
const status = document.getElementById("status");
const resetButton = document.getElementById("resetFilters");

//retrieve categories from MongoDB
async function loadCategories(){
    try{
        const response = await fetch("/api/Categories");
        if (!response.ok){
            throw new Error("Unable to retrieve categories");
        }
        const categories = await response.json();
        categories.forEach(function (category){
            const option = document.createElement("option");
            option.value = category.name;
            option.textContent = category.name;
            categoryFilter.appendChild(option);
        });
    }catch (error){
        console.error("Error loading categories:", error);
    }
}

//retrieve yarn types from MongoDB
async function loadYarns(){
    try{
        const response = await fetch("/api/yarns");
        if (!response.ok){
            throw new Error("Unable to retrieve yarns");
        }
        const yarns = await response.json();
        yarns.forEach(function (yarn){
            const option = document.createElement("option");
            option.value = yarn.name;
            option.textContent = yarn.name;
            yarnFilter.appendChild(option);
        });
    } catch (error){
        console.error("Error loading yarns:", error);
    }
}

//retrieve projects using filters
let requestNumber = 0;
async function loadProjects(){
    const currentRequest = ++requestNumber;
    status.textContent = "Loading projects...";
    resultCount.textContent = "";
    try{
        //create url query parameters
        const params = new URLSearchParams();

        //search by project name
		if (search.value.trim() !== ""){
            params.set("search", search.value.trim());
        }
        //filter by craft type 
		if (craftFilter.value !== ""){
            params.set("craftType", craftFilter.value);
        }
		//filter by difficulty
        if (difficultyFilter.value !== ""){
            params.set("difficulty", difficultyFilter.value);
        }
		//filter by category 
        if (categoryFilter.value !== ""){
            params.set("category", categoryFilter.value);
        }
		//filter by yarn type
        if (yarnFilter.value !== ""){
            params.set("yarnType", yarnFilter.value);
        }
		//sort the projects
        params.set("sort", sortFilter.value);

        // Send request to Node.js
        const response = await fetch("/api/Patterns?" + params.toString());
        if (!response.ok){
            throw new Error("Unable to retrieve projects");
        }
        const projects = await response.json();

        //ignore outdated search results
        if (currentRequest !== requestNumber){
            return;
        }
        //display matching projects
        displayProjects(projects);
        status.textContent = "";
	
	//error message
    }catch(error){
        if (currentRequest !== requestNumber){
            return;
        }
        console.error(error);
        container.innerHTML = "";
        status.textContent = "Error loading projects.";
    }
}
//display project cards
function displayProjects(projects){
	//clear previous results
	container.innerHTML = "";
    
	//diplay number of matching projects
	resultCount.textContent = projects.length + " project(s) found";
	
	//check id any projects match the filters
    if (projects.length === 0){
        const message = document.createElement("p");
        message.textContent = "No projects match your search.";
        container.appendChild(message);
        return;
    }
	//create a card for each project
    projects.forEach(function (project){

        //create project card
        const card = document.createElement("article");
        card.className = "project-card";

        //add project image
        if (project.image){
            const image = document.createElement("img");
            image.src = "images/" + project.image;
            image.alt = project.name;
			image.onerror = function (){
                image.style.display = "none";
            };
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

        //difficulty
        const difficulty = document.createElement("span");
        difficulty.className = "difficulty " + project.difficulty.toLowerCase();
        difficulty.textContent = project.difficulty;

        //category
        const category = document.createElement("p");
        category.textContent = "Category: " + project.category;

        //yarn type
        const yarn = document.createElement("p");
        yarn.textContent = "Yarn: " + project.yarnType;

        //estimated completion time
        const time = document.createElement("p");
        time.textContent = "Estimated Time: " + project.estimatedHours + " hours";

        //details page link
        const link = document.createElement("a");
        link.href = "details.html?id=" + project._id;
        link.className = "button";
        link.textContent = "View Project";

        //add information to the card
        content.appendChild(name);
        content.appendChild(craft);
        content.appendChild(difficulty);
        content.appendChild(category);
        content.appendChild(yarn);
        content.appendChild(time);
        content.appendChild(link);
		
		//add completed xard to the page
        card.appendChild(content);
        container.appendChild(card);
    });
}

//reset all filters
function resetFilters(){
    search.value = "";
    craftFilter.value = "";
    difficultyFilter.value = "";
    categoryFilter.value = "";
    yarnFilter.value = "";
    sortFilter.value = "name";

    //remove craft type from the URL
    window.history.replaceState(null, "", "patterns.html");

    //reload all projects
	loadProjects();
}

//read craft type from navigation link
function checkURL(){
    const params = new URLSearchParams(window.location.search);
    const craftType = params.get("craftType");
    if (craftType === "Knitting" || craftType === "Crochet"){
        craftFilter.value = craftType;
    }
}

//event listeners
search.addEventListener("input", loadProjects);
craftFilter.addEventListener("change", loadProjects);
difficultyFilter.addEventListener("change", loadProjects);
categoryFilter.addEventListener("change", loadProjects);
yarnFilter.addEventListener("change", loadProjects);
sortFilter.addEventListener("change", loadProjects);
resetButton.addEventListener("click", resetFilters);

//run when the page loads
checkURL();
loadCategories();
loadYarns();
loadProjects();
