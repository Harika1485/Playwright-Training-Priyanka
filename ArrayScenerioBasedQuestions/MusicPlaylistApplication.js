let favoriteSongs= ["Song1","Song2","Song3"]
console.log(favoriteSongs)
let Playlist = favoriteSongs.reverse()
console.log(Playlist)
Playlist.pop()
console.log(Playlist)
Playlist.unshift("NewSong")
console.log(Playlist)
console.log(Playlist.join(","))