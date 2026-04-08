interface ApiResponse<T> {
  data: T | null;
  status: number;
  error: string | null;
}

type ListResponse<T> = {
  results: T[];
};

type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
};

type ApiLocation = {
  id: number;
  name: string;
  type: string;
  dimension: string;
};

async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      return {
        data: null,
        status: response.status,
        error: `HTTP error: ${response.status} ${response.statusText}`,
      };
    }

    const data = (await response.json()) as T;

    return {
      data,
      status: response.status,
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      status: 500,
      error:
        error instanceof Error ? `Network error: ${error.message}` : "Network error",
    };
  }
}

class ApiService<T> {
  constructor(private readonly endpoint: string) {}

  async getAll(): Promise<ApiResponse<T[]>> {
    const response = await fetchData<T[] | ListResponse<T>>(this.endpoint);

    if (!response.data) {
      return {
        data: null,
        status: response.status,
        error: response.error,
      };
    }

    const data = Array.isArray(response.data)
      ? response.data
      : response.data.results;

    return {
      data,
      status: response.status,
      error: null,
    };
  }

  async getOne(id: number): Promise<ApiResponse<T>> {
    return fetchData<T>(`${this.endpoint}/${id}`);
  }
}

async function main() {
  const characterService = new ApiService<Character>(
    "https://rickandmortyapi.com/api/character"
  );

  const locationService = new ApiService<ApiLocation>(
    "https://rickandmortyapi.com/api/location"
  );

  const allCharacters = await characterService.getAll();
  console.log("Characters:", allCharacters);

  const oneCharacter = await characterService.getOne(1);
  console.log("Character 1:", oneCharacter);

  const allLocations = await locationService.getAll();
  console.log("Locations:", allLocations);

  const oneLocation = await locationService.getOne(1);
  console.log("Location 1:", oneLocation);

  const invalidCharacter = await characterService.getOne(99999);
  console.log("Invalid character:", invalidCharacter);
}

main();
