const path = require('path')
const express = require('express')
const router = express.Router()
const basePath = path.join(__dirname, '../template')


router.get("/", (req, res) =>{
    res.sendFile(`${basePath}/index.html`)
})

router.get("/timeline", (req, res) => {
    res.sendFile(`${basePath}/timeline.html`)
})


module.exports = router