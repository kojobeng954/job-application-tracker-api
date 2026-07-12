function validateApplication(req, res, next) {
    const { company, role, status } = req.body

    if (!company || !role || !status) {
        return res.status(400).json({ error: "Company, role, and status are required" })
    }

    const validStatuses = ["applied", "interview", "offer", "rejected"]
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: `Status must be one of: ${validStatuses.join(", ")}` })
    }

    next()
}

export default validateApplication