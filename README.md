
# NASA React Native App

A React Native application that displays NASA's Astronomy Picture of the Day (APOD) images with daily and historical data.

## Project Structure

```
src/
├── components/
│   ├── Header/
│   ├── TodayImage/
│   ├── PostImage/
│   └── LastFiveDaysImage/
├── views/
│   ├── Detail/
│   └── Home/
├── hooks/
├── types/
├── routes/
├── constants/
└── utils/
```

## Key Features

- **Today's Image**: Display the current NASA APOD with title, date, and explanation
- **Image History**: Browse images from the last five days
- **Detail View**: Full-screen image details with scrollable explanation
- **Navigation**: Stack-based navigation between Home and Detail screens

## Components

### TodayImage
Displays today's featured image with action button.

### PostImage
List item component showing image metadata with navigation.

### Detail
Full-screen view with image, title, date, and scrollable explanation.

## Type System

- `PostImage`: Image data structure from NASA API
- `RootStackParams`: Navigation route parameters
- `PostImageNavigationProps`: Navigation type for Detail screen

## Styling

Dark blue theme with accent colors:
- Primary background: `rgba(7,26,93,255)`
- Card background: `#2c449d`
- Text: White (`#FFF`)
- Borders: White with rounded corners
