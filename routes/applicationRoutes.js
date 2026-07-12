import {getAllApplications, getApplicationById, createApplication, updateApplication, deleteApplication} from "../controllers/applicationController.js"
import express from "express"

const route = express.Router()
import validateApplication from "../middleware/validateApplication.js"

route.post("/applications", validateApplication, createApplication)
route.put("/applications/:id", validateApplication, updateApplication)
route.get("/applications", getAllApplications)
route.get("/applications/:id", getApplicationById)
route.delete("/applications/:id", deleteApplication)

export default route