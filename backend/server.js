const express = require("express")
const cors = require("cors")

const app = express()
app.use(express.json())

app.use(cors())


app.post('/api/transform', (req, res) => {
    const {sentence} = req.body

    if(typeof(sentence) !== 'string') {
        return res.json({error: "Invalid sentence"})
    }

    const words = sentence.split(' ').filter(word => word.length > 0)
    const noOfWords = words.length
    const uniqueWords = [...new Set(words.map(word => word.toLowerCase()))]
    const reversedWords = words.reverse().join(' ')

    res.json({
        word_count: noOfWords,
        unique_words: uniqueWords,
        reversed_sentence: reversedWords
    })
})

app.listen(3000, () => {
    console.log("server started successfully")
})