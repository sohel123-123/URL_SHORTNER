const diary = new Map();

function setUser(id,user) {
    diary.set(id,user)
}

function getUser(id) {
   return diary.get(id)
}

module.exports = ({
    setUser,
    getUser,
})