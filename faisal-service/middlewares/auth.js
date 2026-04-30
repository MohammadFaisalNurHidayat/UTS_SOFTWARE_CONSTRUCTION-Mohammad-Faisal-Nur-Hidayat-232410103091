const formatResponse = (res, statusCode, success, message, data = null) => {
  const response = { success, message }
  if (data !== null) {
    response.data = data
  }
  return res.status(statusCode).json(response)
}

const verifyToken = (req, res, next) => {
  // Kita membuat simulasi API Key sederhana untuk keamanan.
  // Klien harus mengirimkan header: Authorization: Bearer {token} atau x-api-key: {token}
  
  const token = req.header('x-api-key') || req.header('Authorization');

  if (!token) {
    return formatResponse(res, 401, false, 'Akses Ditolak. API Key tidak ditemukan pada header (Gunakan x-api-key atau Authorization).');
  }

  // Token rahasia simulasi (Bisa diatur dari .env nantinya)
  // Untuk contoh ini, token yang valid adalah "faisal-secret-key-2026"
  const VALID_TOKEN = process.env.API_KEY || "faisal-secret-key-2026";

  // Membersihkan token jika menggunakan format "Bearer <token>"
  const cleanedToken = token.replace('Bearer ', '');

  if (cleanedToken !== VALID_TOKEN) {
    return formatResponse(res, 403, false, 'Akses Dilarang. API Key tidak valid.');
  }

  // Jika token valid, lanjut ke controller
  next();
};

module.exports = {
  verifyToken
};
