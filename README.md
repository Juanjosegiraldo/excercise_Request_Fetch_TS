# Rick and Morty API with TypeScript

Simple TypeScript example using:

- `ApiResponse<T>`
- `fetchData<T>`
- `ApiService<T>`

This project uses the Rick and Morty API:
`https://rickandmortyapi.com/api`

## What this project does

- Gets a list of characters
- Gets one character by ID
- Gets a list of locations
- Gets one location by ID
- Shows how an invalid ID is handled

## Project structure

- `ApiResponse<T>`: generic interface for any API response
- `fetchData<T>`: generic function with `fetch`, `try/catch`, and HTTP validation
- `ApiService<T>`: reusable class for one API endpoint

## How to run

```bash
npm install
npm run dev
```

## Important ideas

- `response.ok` is `false` for HTTP errors like `404`
- A network error is different from an HTTP error
- `data` can be `null` when something fails
- `error` can be `null` when everything is fine

## Example endpoints used

- `https://rickandmortyapi.com/api/character`
- `https://rickandmortyapi.com/api/location`
