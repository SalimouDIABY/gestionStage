import bcrypt from 'bcryptjs'

const motDePasse = '1234'
const hash = await bcrypt.hash(motDePasse, 10)
console.log(hash)