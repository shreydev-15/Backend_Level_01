const express = require('express');
const router = express.Router();


const {
    createnote,
    getAllNotes,
    getNoteById,
    updateNoteById,
    deleteNoteById
} = require('../controllers/controllers');

router.post('/', createnote);
router.get('/', getAllNotes);
router.get('/:id', getNoteById);
router.put('/:id', updateNoteById);
router.delete('/:id', deleteNoteById);

module.exports = router;