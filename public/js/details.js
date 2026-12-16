//retrieve project
async function loadProject(){
    const status = document.getElementById("status");
    status.textContent = "Loading projects...";

    //retrieve pattern id from the url
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id){
        status.textContent = "No project selected.";
        return;
    }
    try{
        //retrieve pattern from Node.js
        const response = await fetch("/api/Patterns/" + id);

        if (!response.ok){
            throw new Error("Project not found");
        }
        const project = await response.json();

        //display project information
        displayProject(project);
        status.textContent = "";

        //display yarn cost chart
        loadCostChart(id, project.yarnType);

    }catch(error){
        console.error(error);
        status.textContent = "Error loading project details.";
    }
}

//display project information
function displayProject(project){
    document.getElementById("projectName").textContent = project.name;
    document.getElementById("craftType").textContent = project.craftType;
    document.getElementById("category").textContent = project.category;
    document.getElementById("difficulty").textContent = project.difficulty;
    document.getElementById("yarnType").textContent = project.yarnType;

    //display tools array
    document.getElementById("tools").textContent = Array.isArray(project.tools) && project.tools.length > 0 ? project.tools.join(", ") :"Not specified";

    //display tool size if the html element exists
    const toolSize = document.getElementById("toolSize(mm)");
    if (toolSize){
        toolSize.textContent = project.toolSize ?? "Not specified";
    }
	
    document.getElementById("estimatedHours").textContent = project.estimatedHours;
    document.getElementById("yarnQuantity").textContent = project.yarnQuantity;
    document.getElementById("description").textContent = project.description;

    // Display estimated yarn cost
    const cost = document.getElementById("estimatedCost");
    if (typeof project.estimatedCost === "number"){
        cost.textContent = "€" + project.estimatedCost.toFixed(2);
    }else{
        cost.textContent = "Not available";
    }
    // Display image
    displayImage(project);

    // Change browser tab title
    document.title = project.name + "Knitiing_Crocheting";
}

//display project image
function displayImage(project){
    const image = document.getElementById("projectImage");
    if (project.image){
		image.onerror = function(){
            image.hidden = true;
        };
        image.src = "images/" + project.image;
        image.alt = project.name;
        image.hidden = false;
    }else{
        image.hidden = true;
    }
}

//retrieve and display yarn cost
async function loadCostChart(id, recommendedYarn){
    try{
        //retrieve calculated yarn cost from Node.js
		const response = await fetch("/api/Patterns/" + id + "/costs");
        if (!response.ok){
            throw new Error("Unable to retrieve yarn costs");
        }
        const costs = await response.json();

        //retrieve yarn names
        const labels = costs.map(function (yarn){
            return yarn.yarnType;
        });
        //retrieve estimated costs
        const values = costs.map(function (yarn){
            return yarn.estimatedCost;
        });
        //highlight recommended yarn
        const colours = costs.map(function (yarn){
            if (yarn.yarnType === recommendedYarn){
                return "#A8B5A2";
            } else{
                return "#D9B8AD";
            }
        });

        //get html canvas
        const canvas = document.getElementById("costChart");

        //create Chart.js bar chart
        new Chart(canvas,{
            type: "bar",
            data:{
                labels: labels,
                datasets: [{
                    label: "Estimated Yarn Cost (€)",
                    data: values,
                    backgroundColor: colours,
                    borderColor: "#C5A88B",
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options:{
                responsive: true,
                maintainAspectRatio: false,
                plugins:{
                    legend:{
                        display: false
                    },
                    tooltip:{
                        callbacks:{
                            label: function (context){
                                return "Estimated Cost: €" + context.parsed.y.toFixed(2);
                            }
                        }
                    }
                },
                scales:{
                    y:{
                        beginAtZero: true,
                        title:{
                            display: true,
                            text: "Estimated Cost (€)"
                        }
                    },
                    x:{
                        title:{
                            display: true,
                            text: "Yarn Type"
                        }
                    }
                }
            }
        });
		
    }catch (error){
        console.error(error);
        document.getElementById("status").textContent = "Cost chart is unavailable.";
    }
}

//load the page
loadProject();
