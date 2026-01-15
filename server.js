const express = require('express')
const app = express()

const PORT = process.env.PORT || 3000

const links = [
  "https://wa.me/77075514282",
  "https://wa.me/77714134918",
  "https://wa.me/77073262451",
  "https://wa.me/77052385430",
  "https://wa.me/77479433025"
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

