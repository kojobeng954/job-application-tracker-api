import express from "express"
import fs from "fs/promises"
const filePath = "./data/applications.json"

async function readApplications() {
    const data = await fs.readFile(filePath, "utf-8")
    return JSON.parse(data)
}

async function writeApplications(applications) {
    await fs.writeFile(filePath, JSON.stringify(applications, null, 2))
}

async function getAllApplications(req,res,next) {
    try {
        const applications = await readApplications()
        const { status } = req.query
        if (status) {
            const filtered = applications.filter((j) => j.status === status)
            return res.json(filtered)
        }
        res.json(applications)
    } catch (error) {
        console.log(`Error: ${error}`)
    }
}

async function getApplicationById(req,res,next) {
    try {
        const id = Number(req.params.id)
        const applications = await readApplications()
        const job = applications.find((j) => j.id === id)
        if (!job) {
            return res.status(404).json({ error: "Job not found" })
        }
        res.json(job)
    } catch (error) {
        console.log(`Error: ${error}`)
    }
}

async function createApplication(req,res,next){
    try {
        const { company, role, status, dateApplied, notes } = req.body
        const applications = await readApplications()
        const newJob = {
            id: applications.length ? applications[applications.length - 1].id + 1 : 1,
            company,
            role,
            status,
            dateApplied,
            notes,
        }
        applications.push(newJob)
        await writeApplications(applications)
        res.status(201).json(newJob)
    } catch (error) {
        console.log(`Error: ${error}`)
    }
}

async function updateApplication(req,res,next) {
    try {
        const id = Number(req.params.id);
        const { company, role, status, dateApplied, notes } = req.body;
        const applications = await readApplications();
        const index = applications.findIndex((l) => l.id === id);
        if (index === -1) {
            return res.status(404).json({ error: "Job not found" });
        }
        applications[index] = { ...applications[index], company, role, status, dateApplied, notes }
        await writeApplications(applications);
        res.json(applications[index]); 
    } catch (error) {
        console.log(`Error: ${error}`)
    }
}

async function deleteApplication(req,res,next) {
    try {
        const id = Number(req.params.id);
        const applications = await readApplications();
        const index = applications.findIndex((l) => l.id === id);
        if (index === -1) {
            return res.status(404).json({ error: "Job not found" });
        }
        applications.splice(index, 1);
        await writeApplications(applications);
        res.json({ message: "Job deleted successfully" })
    } catch (error) {
        console.log(`Error: ${error}`)
    }
}

export {getAllApplications, getApplicationById, createApplication, updateApplication, deleteApplication}