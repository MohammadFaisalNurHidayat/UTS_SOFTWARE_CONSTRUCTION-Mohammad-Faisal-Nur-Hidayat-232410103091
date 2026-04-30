const { Faisal } = require('../models')

// Fungsi helper untuk standarisasi format response
const formatResponse = (res, statusCode, success, message, data = null) => {
  const response = { success, message }
  if (data !== null) {
    response.data = data
  }
  return res.status(statusCode).json(response)
}

// CREATE
exports.create = async (req, res) => {
  try {
    const { name, skill, level, description } = req.body;

    // Validasi Input Dasar
    if (!name || !skill || !level || !description) {
      return formatResponse(res, 400, false, 'Semua field (name, skill, level, description) harus diisi');
    }

    const data = await Faisal.create({ name, skill, level, description });
    return formatResponse(res, 201, true, 'Data berhasil dibuat', data);
  } catch (err) {
    return formatResponse(res, 500, false, 'Terjadi kesalahan pada server: ' + err.message);
  }
}

// READ ALL (dilengkapi dengan Pagination & Sorting)
exports.getAll = async (req, res) => {
  try {
    // Parameter Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Faisal.findAndCountAll({
      limit,
      offset,
      order: [['createdAt', 'DESC']] // Mengurutkan dari yang terbaru
    });

    const totalPages = Math.ceil(count / limit);

    return formatResponse(res, 200, true, 'Data berhasil diambil', {
      totalItems: count,
      totalPages,
      currentPage: page,
      items: rows
    });
  } catch (err) {
    return formatResponse(res, 500, false, 'Terjadi kesalahan pada server: ' + err.message);
  }
}

// READ BY ID
exports.getById = async (req, res) => {
  try {
    const data = await Faisal.findByPk(req.params.id);

    if (!data) {
      return formatResponse(res, 404, false, 'Data tidak ditemukan');
    }

    return formatResponse(res, 200, true, 'Data berhasil diambil', data);
  } catch (err) {
    return formatResponse(res, 500, false, 'Terjadi kesalahan pada server: ' + err.message);
  }
}

// UPDATE
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, skill, level, description } = req.body;

    const data = await Faisal.findByPk(id);

    if (!data) {
      return formatResponse(res, 404, false, 'Data tidak ditemukan');
    }

    // Melakukan update hanya pada field yang diberikan di req.body
    await data.update({
      name: name || data.name,
      skill: skill || data.skill,
      level: level || data.level,
      description: description || data.description
    });

    return formatResponse(res, 200, true, 'Data berhasil diperbarui', data);
  } catch (err) {
    return formatResponse(res, 500, false, 'Terjadi kesalahan pada server: ' + err.message);
  }
}

// DELETE
exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Faisal.findByPk(id);

    if (!data) {
      return formatResponse(res, 404, false, 'Data tidak ditemukan');
    }

    await data.destroy();

    return formatResponse(res, 200, true, 'Data berhasil dihapus');
  } catch (err) {
    return formatResponse(res, 500, false, 'Terjadi kesalahan pada server: ' + err.message);
  }
}