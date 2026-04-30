const express = require('express')
const router = express.Router()

// Import Middleware
const { verifyToken } = require('../middlewares/auth')

const {
  create,
  getAll,
  getById,
  update,
  remove
} = require('../controllers/faisalController')

// Terapkan middleware verifyToken ke rute yang membutuhkan otentikasi
// Bisa diterapkan ke semua rute dengan: router.use(verifyToken) sebelum route definisinya
// Atau diterapkan per-rute seperti di bawah ini:
router.post('/', verifyToken, create)
router.get('/', verifyToken, getAll)
router.get('/:id', verifyToken, getById)
router.put('/:id', verifyToken, update)
router.delete('/:id', verifyToken, remove)

module.exports = router