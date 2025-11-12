const fortune = require('./fortunes.json')

const getFortune = () => {
    const index = Math.floor(Math.random() * 10)
    return console.log((fortune[index]))
}

module.exports = getFortune