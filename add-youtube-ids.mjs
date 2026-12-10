import fs from 'fs';

const songs = JSON.parse(fs.readFileSync('c:\\Users\\OWNER\\Documents\\jolic-app\\src\\data\\songs.json', 'utf8'));

// Add youtubeId to each song - using placeholder format: PL + number + xYzABcDeFgHi
// User will replace these with actual YouTube video IDs
songs.forEach((s, i) => {
  s.youtubeId = `PL${(i + 1).toString().padStart(2, '0')}xYzABcDeFgHi`;
});

// Verify
const hasIds = songs.every(s => s.youtubeId && s.youtubeId.startsWith('PL'));
console.log('All songs have youtubeId:', hasIds);
console.log('Sample IDs:', songs.slice(0,3).map(s => s.youtubeId));

// Write back
fs.writeFileSync('c:\\Users\\OWNER\\Documents\\jolic-app\\src\\data\\songs.json', JSON.stringify(songs, null, 2) + '\n');
console.log('Updated songs.json with youtubeId fields');