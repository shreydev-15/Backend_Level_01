const express = require('express')
const router = express.Router()

const {
    createtask,
    getalltask,
    gettaskbyid,
    updatetask,
    deletetask
} = require('../controllers/controllers')

router.post('/', createtask)
router.get('/', getalltask)
router.get('/:id', gettaskbyid)
router.put('/:id', updatetask)
router.delete('/:id', deletetask)

module.exports = router