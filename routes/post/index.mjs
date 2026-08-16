import express from "express"

const router = express.Router()

router.post("/post", (req, res, next) => {
    try {

        res.send({
            message: "Post Created"
        })

    } catch (error) {
        console.error(error);
        return res.status(500).send({
            message: "Internal Server Error"
        })
    }
})


router.get("/post", (req, res, next) => {
    try {

        res.send({
            message: "All Post Fetched"
        })

    } catch (error) {
        console.error(error);
        return res.status(500).send({
            message: "Internal Server Error"
        })
    }
})


router.get("/post/:postId", (req, res, next) => {
    try {

        const postId = req.params.postId

        res.send({
            message: "Single Post Fetched"
        })

    } catch (error) {
        console.error(error);
        return res.status(500).send({
            message: "Internal Server Error"
        })
    }
})


router.delete("/post/:postId", (req, res, next) => {
    try {

        const postId = req.params.postId

        res.send({
            message: "Single Post Deleted"
        })

    } catch (error) {
        console.error(error);
        return res.status(500).send({
            message: "Internal Server Error"
        })
    }
})


router.put("/post/:postId", (req, res, next) => {
    try {

        const postId = req.params.postId

        res.send({
            message: "Single Post Updated"
        })

    } catch (error) {
        console.error(error);
        return res.status(500).send({
            message: "Internal Server Error"
        })
    }
})


export default router