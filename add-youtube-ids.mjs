import fs from 'fs';

const songs = JSON.parse(fs.readFileSync('c:\\Users\\OWNER\\Documents\\jolic-app\\src\\data\\songs.json', 'utf8'));

// Keep an empty youtubeId field until the real video ID is known.
songs.forEach((song) => {
  song.youtubeId = '';
});

const hasFields = songs.every((song) => typeof song.youtubeId === 'string');
console.log('All songs have a youtubeId field:', hasFields);

// Write back
fs.writeFileSync('c:\\Users\\OWNER\\Documents\\jolic-app\\src\\data\\songs.json', JSON.stringify(songs, null, 2) + '\n');
console.log('Updated songs.json with empty youtubeId fields');