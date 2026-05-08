import multer from 'multer'
import path from 'path'
import fs from 'fs'

const creerDossier = (dossier) => {
  if (!fs.existsSync(dossier)) {
    fs.mkdirSync(dossier, { recursive: true })
  }
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let dossier = 'uploads/'
    if (file.fieldname === 'cv') dossier = 'uploads/cv/'
    else if (file.fieldname === 'lettre') dossier = 'uploads/lettres/'
    else if (file.fieldname === 'rapport') dossier = 'uploads/rapports/'
    else if (file.fieldname === 'convention') dossier = 'uploads/conventions/'
    creerDossier(dossier)
    cb(null, dossier)
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(null, unique + path.extname(file.originalname))
  },
})

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true)
  } else {
    cb(new Error('Seuls les fichiers PDF sont acceptés.'), false)
  }
}

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } })

export default upload