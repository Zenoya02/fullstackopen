# Part 2: Communicating with server

- [courseinfo](courseinfo): exercises 2.1–2.5
- [phonebook](phonebook): exercises 2.6–2.17
- [countries](countries): exercises 2.18–2.20

## Running the phonebook

The phonebook needs json-server running in another terminal:

```
cd phonebook
npm install
npm run server
```

```
npm run dev
```

## Running countries with the weather

The weather comes from [OpenWeatherMap](https://openweathermap.org/), so the app needs an API key in the `VITE_SOME_KEY` environment variable. In PowerShell:

```
($env:VITE_SOME_KEY="your-key-here") -and (npm run dev)
```

In bash:

```
export VITE_SOME_KEY=your-key-here && npm run dev
```
