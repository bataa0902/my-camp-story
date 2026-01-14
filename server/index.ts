import app from "./express-app"

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`My Camp Story Express API running on http://localhost:${PORT}`)
})

