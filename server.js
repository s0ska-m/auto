const express = require('express')
const app = express()

const PORT = process.env.PORT || 3000

const links = [
  "https://wa.me/77003939896?text=%D0%91%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9%20%D1%82%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80%20%D0%B0%D0%BB%D0%B0%D0%BC%D1%8B%D0%BD.",
  "https://wa.me/77083060212?text=%D0%91%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9%20%D1%82%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80%20%D0%B0%D0%BB%D0%B0%D0%BC%D1%8B%D0%BD.",
  "https://wa.me/77084884535?text=%D0%91%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9%20%D1%82%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80%20%D0%B0%D0%BB%D0%B0%D0%BC%D1%8B%D0%BD.",
  "https://wa.me/77003013106?text=%D0%91%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%BD%D1%8B%D0%B9%20%D1%82%D0%B5%D0%BB%D0%B5%D0%B2%D0%B8%D0%B7%D0%BE%D1%80%20%D0%B0%D0%BB%D0%B0%D0%BC%D1%8B%D0%BD.",
]

let index = 0

function next() {
  const link = links[index]
  index = (index + 1) % links.length
  return link
}

app.get('/', (req, res) => {
  const link = next()
  res.send(`
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Redirecting...</title>
<script>setTimeout(()=>location.href="${link}",200)</script>
</head>
<body>Переадресация в WhatsApp...</body>
</html>
  `)
})

app.listen(PORT, () => console.log('RUNNING ON ' + PORT))

