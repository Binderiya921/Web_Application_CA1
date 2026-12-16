//import packages
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const path = require("path");

//server configuration
const app = express();
const PORT = process.env.PORT || 3000;
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017"
const client = new MongoClient(uri);
let db;

//serve frontend files
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

//retrieve projects with search, filters and sorting
app.get("/api/patterns", async function (req, res){
    try{
        let filter = {};
        let sort = {name: 1};

        //search by project name
        if (typeof req.query.search === "string" && req.query.search){
            const search = req.query.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            filter.name = {
                $regex: search,
                $options: "i"
            };
        }
        //craft type
        if (typeof req.query.craftType === "string" && req.query.craftType){
            filter.craftType = req.query.craftType;
        }
        //difficulty
        if (typeof req.query.difficulty === "string" && req.query.difficulty){
            filter.difficulty = req.query.difficulty;
        }
        //category
        if (typeof req.query.category === "string" && req.query.category){
            filter.category = req.query.category;
        }
        //yarn type
        if (typeof req.query.yarnType === "string" && req.query.yarnType){
            filter.yarnType = req.query.yarnType;
        }
        //sort by estimated time
        if (req.query.sort === "shortest"){
            sort = {estimatedHours: 1};
        }
        if (req.query.sort === "longest"){
            sort = {estimatedHours: -1};
        }
        //retrieve matching projects
        const projects = await db.collection("Patterns")
            .find(filter)
            .sort(sort)
            .toArray();
        res.json(projects);
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Error retrieving projects"});
    }
});

//retrieve an indivual project
app.get("/api/patterns/:id", async function (req, res){
    try{
        const id = req.params.id;
        
		//validate MongoDB ID
        if (!ObjectId.isValid(id)){
            return res.status(400).json({message: "Invalid project id"});
        }

        //find selected project
		const project = await db.collection("Patterns").findOne({_id: new ObjectId(id)});
		//check if project exists
        if (!project){
            return res.status(404).json({message: "project not found"
            });
        }
		//find the recommended yarn
        const yarn = await db.collection("Yarn").findOne({name: project.yarnType});
        // Calculate estimated yarn cost
        let estimatedCost = null;
		//calculate estimated yarn cost
        if (yarn){
            estimatedCost =(project.yarnQuantity/50)*yarn.pricePer50g;
            estimatedCost = Number(estimatedCost.toFixed(2));
        }
        //add calculated cost to the response
        project.estimatedCost = estimatedCost;
		//return project information
        res.json(project);
	
	//error
    }catch (error){
        console.error(error);
        res.status(500).json({message: "Error retrieving project"});
    }
});

//retrieve all yarn types
app.get("/api/yarns", async function (req, res){
    try{
        const yarns = await db.collection("Yarn")
            .find({})
            .sort({name: 1})
            .toArray();
        res.json(yarns);
    }catch (error){
        console.error(error);
        res.status(500).json({message: "Error retrieving yarns"});
    }
});

//retrieve all categories
app.get("/api/categories", async function (req, res){
    try{
        const categories = await db.collection("Categories")
            .find({})
            .sort({name: 1})
            .toArray();
        res.json(categories);
    }catch (error){
        console.error(error);
        res.status(500).json({message: "Error retrieving categories"});
    }
});

//calculate yarn cost comparison

app.get("/api/patterns/:id/costs", async function (req, res){
    try {
        const id = req.params.id;
        //validate project id
		if (!ObjectId.isValid(id)){
            return res.status(400).json({message: "Invalid pattern ID"});
        }
		//retrieve selected project
        const project = await db.collection("Patterns").findOne({_id: new ObjectId(id)});
		if (!project){
            return res.status(404).json({message: "project not found"});
		}
        //retrieve all yarn materials
		const yarns = await db.collection("Yarn")
            .find({})
            .toArray();

        //calculate the cost for every yarn type
        const costs = yarns.map(function (yarn){
            const cost = (project.yarnQuantity/50)*yarn.pricePer50g;
            return{
                yarnType: yarn.name,
                estimatedCost: Number(cost.toFixed(2))
            };
        });

        //sort from cheapest to most expensive
        costs.sort(function (a, b){return a.estimatedCost - b.estimatedCost;});
		//return calculated costa
        res.json(costs);

    }catch (error){
        console.error(error);
        res.status(500).json({message: "Error calculating yarn costs"});
    }
});

//connect to MongoDB and start the server
async function startServer(){
    try{
        await client.connect();
        db = client.db("Knitting_Crocheting");
        console.log("Connected to MongoDB successfully");
		console.log("Database: Knitting_Crocheting");
        app.listen(PORT, function(){
            console.log("Server running at http://localhost:" + PORT);
        });
    }catch(error){
        console.error("MongoDB connection failed:", error);
    }
}
//start of application
startServer();
