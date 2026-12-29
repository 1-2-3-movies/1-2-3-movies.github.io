# 1-2-3-movies

Public domain film night: a picker for classic films from 1930 and earlier.

**Use it: https://1-2-3-movies.github.io**

- 35 films, with year, credited director, genre and whether they are silent
- Random pick from whatever your filters leave in the draw
- Filter by genre, decade and sound, or search by title and director
- Mark films as seen and skip them (saved in your browser)
- Each film has its own link you can send to someone

## Limits

- It hosts no video. Links go to Internet Archive and Wikipedia search results, not to a checked copy.
- The list covers United States copyright only. Later scores, restorations and re-edits can have their own copyright, and other countries' rules differ.
- There is no length filter, because these films survive in different cuts and speeds.

## Add a film

Edit `films.js`. Films need to have been published in the United States in 1930 or earlier. Include a source for the year and director in your pull request.

## Develop

```sh
npm test        # needs Node 20 or later
npm start       # http://localhost:8000
```

Not connected to any streaming site.

## License

MIT
