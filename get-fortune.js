const getFortune = fortune => {
    const index = Math.floor(Math.random() * 10)
    console.log(fortune[index])
    return index
}

module.exports = getFortune