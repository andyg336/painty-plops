// 2026: one immediate subfolder per entry in the public gallery folder.
// Copy the logged JSON to entries.json manually. Freeze IDs before voting:
// Drive folder iteration order is not guaranteed between runs.
function generateEntriesJSON() {
  const folderId = '1HvbeWHD8JhjE86EfK7LSCSPNOI-BA_j-';

  const folder = DriveApp.getFolderById(folderId);
  const entries = [];
  
  const subfolders = folder.getFolders();
  let entryCounter = 1; // start numbering from 1

  while (subfolders.hasNext()) {
    const entryFolder = subfolders.next();
    const entry = { id: entryCounter, 
                    name: entryFolder.getName(), 
                    images: [],
                  };
    
    const files = entryFolder.getFiles();
    while (files.hasNext()) {
      const file = files.next();
      const name = file.getName().toLowerCase();
      if (name.endsWith('.gif')) {
        entry.preview = file.getId();
      } else if (name.match(/\.(jpg|jpeg|png|webp)$/)) {
        entry.images.push(file.getId());
      } else if (name.match(/\.(mp4|mov|webm)$/)) {
        entry.video = file.getId();
      }
    }
    
    entries.push(entry);
    entryCounter++
  }
  
  Logger.log(JSON.stringify(entries, null, 2));
}
